const { test } = require("node:test");
const assert = require("node:assert/strict");
const { args } = require("../import-static-website.cjs");
const { buildSource } = require("./source.cjs");
const { plan, applyPlan } = require("./plan.cjs");
const { covers } = require("./mongo.cjs");

const source = buildSource(),
	empty = () => ({
		categories: [],
		products: [],
		contentCategories: [],
		contents: [],
	});
const c = source.find((x) => x.kind === "categories"),
	p = source.find((x) => x.kind === "products");
const target = { db: "seed_fixture", hosts: ["localhost"], scope: "all" };
const inspect = (rows, state) => plan(rows, state, target);
function harness(initial, failAt) {
	let state = structuredClone(initial);
	return {
		get state() {
			return state;
		},
		transaction: async (work) => {
			const staged = structuredClone(state);
			let n = 0;
			const result = await work({
				read: async () => staged,
				insert: async (kind, doc) => {
					if (++n === failAt) throw Error("simulated insertion error");
					const id = kind + ":" + staged[kind].length;
					staged[kind].push({ ...doc, isDeleted: false, _id: id });
					return id;
				},
			});
			state = staged;
			return result;
		},
	};
}
test("source matches known archive, categories do not use numeric IDs as identity", () => {
	assert.deepEqual(
		source.reduce((a, r) => ((a[r.kind] = (a[r.kind] || 0) + 1), a), {}),
		{ categories: 10, products: 70, contentCategories: 2, contents: 92 },
	);
	const items = source.filter((r) => r.kind === "products");
	assert.equal(
		items.find((x) => x.doc.code === "WEB-8-39-LOC-GIO-ROKI-R-MAX").parent,
		"loc-gio-loc-nhot",
	);
	for (const id of [14, 16])
		assert.ok(
			items.some(
				(x) => x.doc.code === "WEB-1-" + id + "-TAIMAHA-WAVE-EZ-" + id,
			),
		);
	assert.ok(
		items.every((r) => !r.doc.isActive && !("inventoryProductId" in r.doc)),
	);
	assert.equal(
		buildSource("news").filter((r) => r.kind === "contents").length,
		13,
	);
	assert.equal(
		buildSource("technical").filter(
			(r) =>
				r.kind === "contents" &&
				r.doc.requiresCustomerVerification &&
				r.doc.status === "DRAFT",
		).length,
		79,
	);
});
test("insert only, IDs of actual parents, second run adds nothing", async () => {
	const h = harness(empty());
	const result = await applyPlan({
		target,
		rows: source,
		expected: inspect(source, h.state).digest,
		transaction: h.transaction,
	});
	assert.equal(result.inserted, 174);
	assert.equal(result.skipped, 0);
	assert.equal(result.created.length, 174);
	assert.ok(
		h.state.products.every((row) =>
			h.state.categories.some((cat) => cat._id === row.categoryId),
		),
	);
	assert.ok(
		h.state.contents.every((row) =>
			h.state.contentCategories.some((cat) => cat._id === row.categoryId),
		),
	);
	const before = structuredClone(h.state),
		next = inspect(source, h.state);
	assert.equal(next.counts.skip, 174);
	await applyPlan({
		target,
		rows: source,
		expected: next.digest,
		transaction: h.transaction,
	});
	assert.deepEqual(h.state, before);
});
test("skip current prices, flags, manual names, mapping and unrelated BO data verbatim", async () => {
	const initial = {
		...empty(),
		categories: [{ ...c.doc, _id: "cat", isDeleted: false, isActive: true }],
		products: [
			{
				...p.doc,
				name: "Tên mới trong BO",
				_id: "item",
				categoryId: "cat",
				sellPrice: 339000,
				inventoryProductId: "stock-id",
				isActive: true,
				isDeleted: false,
			},
		],
		invoices: [{ id: "original" }],
	};
	const rows = [c, p],
		h = harness(initial),
		report = inspect(rows, h.state);
	assert.equal(report.counts.skip, 2);
	await applyPlan({
		rows,
		target,
		expected: report.digest,
		transaction: h.transaction,
	});
	assert.deepEqual(h.state, initial);
});
test("tombstones, split keys, wrong parent and name-only matches block whole scope", async () => {
	const cat = { ...c.doc, _id: "cat", isDeleted: false },
		product = { ...p.doc, _id: "p", categoryId: "cat", isDeleted: false };
	for (const [cats, products] of [
		[[{ ...cat, isDeleted: true }], []],
		[[cat], [{ ...product, isDeleted: true }]],
		[[cat], [{ ...product, categoryId: "elsewhere" }]],
		[
			[cat],
			[
				{ ...product, slug: "other" },
				{ ...product, _id: "other", code: "ALT" },
			],
		],
		[[cat], [{ ...product, slug: "other", code: "ALT" }]],
	]) {
		const initial = { ...empty(), categories: cats, products };
		const rows = [c, p],
			h = harness(initial),
			report = inspect(rows, initial);
		assert.ok(report.counts.conflict > 0);
		await assert.rejects(
			applyPlan({
				rows,
				target,
				expected: report.digest,
				transaction: h.transaction,
			}),
			/Conflict/,
		);
		assert.deepEqual(h.state, initial);
	}
});
test("legacy news aliases skip only matching title/type, never unlock existing content", () => {
	const rows = buildSource("news").slice(0, 2),
		a = rows[1];
	const hit = {
		_id: "cms",
		type: "NEWS",
		title: a.doc.title,
		slug: a.aliases[0],
		isDeleted: false,
	};
	assert.equal(inspect(rows, { ...empty(), contents: [hit] }).counts.skip, 1);
	assert.equal(
		inspect(rows, { ...empty(), contents: [{ ...hit, title: "Tin khác" }] })
			.counts.conflict,
		1,
	);
	const tech = buildSource("technical").slice(0, 2);
	assert.equal(
		inspect(tech, {
			...empty(),
			contents: [
				{
					...tech[1].doc,
					_id: "old",
					isDeleted: false,
					requiresCustomerVerification: false,
				},
			],
		}).counts.conflict,
		1,
	);
});
test("target, data and changed decisions invalidate confirmation; failing write rolls back", async () => {
	const rows = [c, p],
		initial = empty(),
		digest = inspect(rows, initial).digest;
	for (const [t, rs, state] of [
		[{ ...target, db: "other" }, rows, initial],
		[target, [c, { ...p, doc: { ...p.doc, name: "Other" } }], initial],
		[
			target,
			rows,
			{ ...initial, categories: [{ ...c.doc, _id: "new", isDeleted: false }] },
		],
	]) {
		const h = harness(state);
		await assert.rejects(
			applyPlan({
				rows: rs,
				target: t,
				expected: digest,
				transaction: h.transaction,
			}),
			/stale/,
		);
		assert.deepEqual(h.state, state);
	}
	const h = harness(initial, 2);
	await assert.rejects(
		applyPlan({ rows, target, expected: digest, transaction: h.transaction }),
		/insertion error/,
	);
	assert.deepEqual(h.state, initial);
});
test("default offline and no implicit confirmation; reject insufficient indexes", () => {
	assert.equal(args([]).mode, "source");
	for (const a of [
		["--apply"],
		["--db", "a", "--apply"],
		["--plan", "--apply"],
		["--upsert"],
		["--db", "a", "--db", "b"],
	])
		assert.throws(() => args(a));
	assert.ok(
		covers(
			{
				unique: true,
				key: { slug: 1 },
				partialFilterExpression: {
					isDeleted: false,
					slug: { $type: "string" },
				},
			},
			"slug",
		),
	);
	for (const idx of [
		{ key: { slug: 1 } },
		{ key: { slug: 1, other: 1 }, unique: true },
		{
			key: { slug: 1 },
			unique: true,
			partialFilterExpression: { isActive: true },
		},
	])
		assert.equal(covers(idx, "slug"), false);
});
