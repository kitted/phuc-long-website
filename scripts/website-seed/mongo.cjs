// Dedicated administrative CLI adapter; never bootstrap Nest, cron jobs or BO models.
const path = require("node:path");
const { createRequire } = require("node:module");
const { kinds } = require("./plan.cjs");
const definitions = {
	categories: [
		"website-orders/schemas/website-products.schema.js",
		"WebsiteProductCategories",
		"website_product_categories",
	],
	products: [
		"website-orders/schemas/website-products.schema.js",
		"WebsiteProducts",
		"website_products",
	],
	contentCategories: [
		"website-contents/schemas/website-content-categories.schema.js",
		"WebsiteContentCategories",
		"website_content_categories",
	],
	contents: [
		"website-contents/schemas/website-contents.schema.js",
		"WebsiteContents",
		"website_contents",
	],
};
function covers(index, field) {
	if (
		!index.unique ||
		Object.keys(index.key).length !== 1 ||
		index.key[field] !== 1
	)
		return false;
	const filter = index.partialFilterExpression;
	if (!filter) return true;
	return Object.keys(filter).every((k) =>
		k === "isDeleted"
			? filter[k] === false
			: k === field &&
			  JSON.stringify(filter[k]) === JSON.stringify({ $type: "string" }),
	);
}
async function openStore({ beRoot, uri, dbName, scope, rows }) {
	const root = path.resolve(beRoot),
		fromBE = createRequire(path.join(root, "package.json"));
	const mongoose = fromBE("mongoose");
	fromBE("reflect-metadata");
	const { getModelForClass } = fromBE("@typegoose/typegoose");
	const ConnectionString = fromBE("mongodb-connection-string-url").default;
	let parsed;
	try {
		parsed = new ConnectionString(uri);
	} catch {
		throw Error("Invalid WEBSITE_SEED_MONGO_URI (URI hidden).");
	}
	if (
		!/^[a-zA-Z0-9_-]+$/.test(dbName) ||
		["admin", "local", "config", "test"].includes(dbName) ||
		parsed.pathname !== "/" + dbName
	)
		throw Error(
			"URI must explicitly contain the exact --db database (not a system/default database).",
		);
	const active = kinds.filter((k) => rows.some((r) => r.kind === k));
	const models = {},
		conn = mongoose.createConnection();
	try {
		await conn.openUri(uri, {
			autoIndex: false,
			autoCreate: false,
			serverSelectionTimeoutMS: 6000,
			appName: "phuclong-website-insert-only",
			readPreference: "primary",
		});
		const db = conn.db,
			namespaces = {};
		for (const kind of active) {
			const [file, cls, snake] = definitions[kind];
			const schemaClass = fromBE(path.join(root, "dist", "collection", file))[
				cls
			];
			const Model = getModelForClass(schemaClass, {
				existingConnection: conn,
				schemaOptions: {
					autoCreate: false,
					autoIndex: false,
					bufferCommands: false,
				},
			});
			const name = Model.collection.collectionName,
				allowed = [snake, cls.toLowerCase()];
			if (!allowed.includes(name))
				throw Error("Unexpected website namespace for " + cls);
			// Atlas can reject $in in listCollections filters. Inspect each exact
			// allowlisted name so a second/ambiguous namespace still blocks apply.
			const found = [];
			for (const candidate of allowed) {
				found.push(...await db.listCollections({ name: candidate }).toArray());
			}
			if (
				found.length !== 1 ||
				found[0].name !== name ||
				found[0].type !== "collection" ||
				!found[0].info?.uuid
			)
				throw Error(
					"Missing/ambiguous website collection for " +
						cls +
						"; refusing to create or infer it.",
				);
			const indexes = await db.collection(name).indexes();
			for (const field of kind === "products" ? ["slug", "code"] : ["slug"])
				if (!indexes.some((i) => covers(i, field)))
					throw Error("Required unique index missing: " + name + "." + field);
			namespaces[kind] = { name, uuid: found[0].info.uuid.toString("hex") };
			models[kind] = Model;
		}
		const target = {
			db: dbName,
			hosts: parsed.hosts.slice().sort(),
			namespaces,
			scope,
		};
		async function transaction(fn) {
			const session = await conn.startSession();
			try {
				return await session.withTransaction(
					() =>
						fn({
							async read() {
								const snapshot = {};
								for (const kind of active) {
									snapshot[kind] = await models[kind].collection
										.find(
											{},
											{
												session,
												maxTimeMS: 12000,
												limit: 20001,
												projection: {
													slug: 1,
													code: 1,
													name: 1,
													title: 1,
													type: 1,
													isDeleted: 1,
													deletedAt: 1,
													categoryId: 1,
													requiresCustomerVerification: 1,
												},
											},
										)
										.toArray();
									if (snapshot[kind].length > 20000)
										throw Error(
											"Website collection exceeds the safe preview limit; no partial scan allowed.",
										);
								}
								return snapshot;
							},
							async insert(kind, doc) {
								const Model = models[kind];
								if (!Model || !Object.hasOwn(definitions, kind))
									throw Error("Write outside website scope");
								// No update/upsert/replace/delete paths. Mongoose applies backend schema validation, timestamps and defaults.
								const [created] = await Model.create([doc], { session });
								return String(created._id);
							},
						}),
					{
						readConcern: { level: "snapshot" },
						writeConcern: { w: "majority" },
						readPreference: "primary",
					},
				);
			} finally {
				await session.endSession();
			}
		}
		return { target, transaction, close: () => conn.close() };
	} catch (e) {
		await conn.close();
		throw e;
	}
}
module.exports = { covers, openStore };
