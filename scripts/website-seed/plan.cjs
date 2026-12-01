const { createHash } = require("node:crypto");
const { norm, slug } = require("./source.cjs");
const kinds = ["categories", "products", "contentCategories", "contents"];
const parentKind = (k) =>
	k === "products" ? "categories" : "contentCategories";
const hash = (value) =>
	createHash("sha256").update(JSON.stringify(value)).digest("hex");
function plan(rows, snapshot, target) {
	const decisions = [],
		parents = new Map();
	for (const row of rows) {
		const { kind, doc } = row,
			all = snapshot[kind];
		const nameKey = (d) => norm(d.name || d.title);
		const keys = [doc.slug, ...(row.aliases || [])].map(norm);
		let candidates = all.filter(
			(d) =>
				keys.includes(norm(d.slug)) ||
				(row.ambiguousLegacySlug && norm(d.slug) === row.ambiguousLegacySlug) ||
				(doc.code && norm(d.code) === norm(doc.code)),
		);
		const sameName = all.filter((d) => nameKey(d) === nameKey(doc));
		// The numeric pair is NOT an identity. If the BO has changed every strong
		// key but the legacy code prefix still exists, require human review.
		const prefix = kind === "products" && doc.code.match(/^WEB-\d+-\d+-/)?.[0];
		const legacyHints =
			prefix && !candidates.length
				? all.filter((d) => norm(d.code).startsWith(norm(prefix)))
				: [];
		// Only the original category import rewrote slugs from the category name.
		if (kind === "categories" && !candidates.length)
			candidates = sameName.filter((d) => norm(d.slug) === slug(doc.name));
		const hit = candidates[0],
			parent = row.parent
				? parents.get(parentKind(kind) + ":" + row.parent)
				: null;
		let reason;
		if (!kinds.includes(kind)) throw Error("Unknown source type");
		if (row.parent && (!parent || parent.action === "conflict"))
			reason = "unresolved-parent";
		else if (candidates.length > 1) reason = "ambiguous-identity";
		else if (!hit && legacyHints.length)
			reason = "legacy-code-prefix-with-different-identity";
		else if (!hit && sameName.length) reason = "name-with-different-identity";
		else if (hit) {
			if (hit.isDeleted !== false || hit.deletedAt)
				reason = "deleted-or-unknown-state";
			else if (
				kind === "products" &&
				(norm(hit.code) !== norm(doc.code) || norm(hit.slug) !== norm(doc.slug))
			)
				reason = "code-slug-disagree";
			else if (
				kind === "products" &&
				(!parent.existingId || String(hit.categoryId) !== parent.existingId)
			)
				reason = "different-product-category";
			else if (
				kind === "contents" &&
				(hit.type !== doc.type ||
					(norm(hit.slug) !== norm(doc.slug) && nameKey(hit) !== nameKey(doc)))
			)
				reason = "different-content-identity";
			else if (
				kind === "contents" &&
				doc.requiresCustomerVerification &&
				!hit.requiresCustomerVerification
			)
				reason = "technical-content-not-locked";
			else if (
				(kind === "categories" || kind === "contentCategories") &&
				(nameKey(hit) !== nameKey(doc) ||
					sameName.some((d) => String(d._id) !== String(hit._id)))
			)
				reason = "ambiguous-category-name";
		}
		const action = reason ? "conflict" : hit ? "skip" : "insert";
		const d = {
			kind,
			slug: doc.slug,
			action,
			...(hit ? { existingId: String(hit._id) } : {}),
			...(reason ? { reason } : {}),
		};
		if (action === "conflict")
			d.candidateIds = [
				...new Set(
					[...candidates, ...sameName, ...legacyHints].map((x) =>
						String(x._id),
					),
				),
			].sort();
		if (kind === "categories" || kind === "contentCategories")
			parents.set(kind + ":" + doc.slug, d);
		decisions.push(d);
	}
	const counts = { insert: 0, skip: 0, conflict: 0 };
	for (const d of decisions) counts[d.action]++;
	const digest = hash({ version: 1, target, rows, decisions });
	return { target, counts, digest, decisions };
}
async function applyPlan({ rows, target, expected, transaction }) {
	return transaction(async (store) => {
		const reviewed = plan(rows, await store.read(), target);
		if (reviewed.counts.conflict || reviewed.digest !== expected)
			throw Error(
				"Conflict or stale confirmation. Run --plan again; transaction aborted.",
			);
		const ids = new Map(),
			created = [];
		for (let i = 0; i < rows.length; i++) {
			const row = rows[i],
				d = reviewed.decisions[i];
			let id = d.existingId;
			if (d.action === "insert") {
				const parentId = row.parent
					? ids.get(parentKind(row.kind) + ":" + row.parent)
					: null;
				if (row.parent && !parentId)
					throw Error("Parent not resolved; transaction aborted.");
				id = await store.insert(row.kind, {
					...row.doc,
					...(parentId ? { categoryId: parentId } : {}),
					...(["contents", "contentCategories"].includes(row.kind)
						? { createdBy: "STATIC_WEBSITE_SEED" }
						: {}),
				});
				created.push({ kind: row.kind, slug: row.doc.slug, id: String(id) });
			}
			ids.set(row.kind + ":" + row.doc.slug, String(id));
		}
		return { inserted: created.length, skipped: reviewed.counts.skip, created };
	});
}
module.exports = { kinds, plan, applyPlan };
