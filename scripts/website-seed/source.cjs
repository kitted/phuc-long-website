// Read only literal exports in the known source files; do not execute TS modules.
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
const root = path.resolve(__dirname, "../../app/data");
const norm = (s) =>
	String(s ?? "")
		.normalize("NFC")
		.trim()
		.toLowerCase();
const slug = (s) =>
	norm(s)
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/đ/g, "d")
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");
const routeSlug = (s) =>
	norm(s)
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");
const html = (s) =>
	String(s ?? "").replace(
		/[&<>"']/g,
		(c) =>
			({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
				c
			],
	);
function literal(n) {
	if (ts.isArrayLiteralExpression(n)) return n.elements.map(literal);
	if (ts.isObjectLiteralExpression(n))
		return Object.fromEntries(
			n.properties.map((p) => {
				if (
					!ts.isPropertyAssignment(p) ||
					!(ts.isIdentifier(p.name) || ts.isStringLiteral(p.name))
				)
					throw Error("Unsupported source property");
				return [p.name.text, literal(p.initializer)];
			}),
		);
	if (ts.isStringLiteralLike(n)) return n.text;
	if (ts.isNumericLiteral(n)) return Number(n.text);
	if (
		n.kind === ts.SyntaxKind.TrueKeyword ||
		n.kind === ts.SyntaxKind.FalseKeyword
	)
		return n.kind === ts.SyntaxKind.TrueKeyword;
	throw Error("Nonliteral source: " + n.getText().slice(0, 70));
}
function read(file, name) {
	const tree = ts.createSourceFile(
		file,
		fs.readFileSync(path.join(root, file), "utf8"),
		ts.ScriptTarget.Latest,
		true,
	);
	if (tree.parseDiagnostics.length) throw Error("Invalid source: " + file);
	for (const s of tree.statements)
		if (ts.isVariableStatement(s))
			for (const d of s.declarationList.declarations)
				if (d.name.getText() === name) return literal(d.initializer);
	throw Error("Missing export " + name);
}
function media(value) {
	if (!value) return "";
	const s = String(value).trim();
	if (/^\/(?!\/)/.test(s) && !s.includes("\\"))
		return "https://phutungdaunhot.com" + s;
	const u = new URL(s);
	if (!["https:", "http:"].includes(u.protocol) || u.username || u.password)
		throw Error("Invalid media URL");
	return s;
}
// Emit a small presentation-only HTML subset. Do not copy scripts, CSS, event
// handlers, forms or arbitrary attributes from the legacy product descriptions.
function cleanHtml(source) {
	const tree = require("parse5").parseFragment(source || "");
	const tags = new Set([
		"p",
		"br",
		"ul",
		"ol",
		"li",
		"strong",
		"b",
		"i",
		"em",
		"h2",
		"h3",
		"h4",
		"h5",
		"table",
		"thead",
		"tbody",
		"tr",
		"td",
		"th",
		"figure",
		"figcaption",
	]);
	function render(n) {
		if (n.nodeName === "#text") return html(n.value);
		if (
			[
				"script",
				"style",
				"iframe",
				"object",
				"embed",
				"template",
				"svg",
				"math",
				"form",
			].includes(n.tagName)
		)
			return "";
		if (n.tagName === "img") {
			const attr = (x) => n.attrs.find((a) => a.name === x)?.value || "";
			return attr("src")
				? `<img src="${html(media(attr("src")))}" alt="${html(attr("alt"))}">`
				: "";
		}
		const inner = (n.childNodes || []).map(render).join("");
		return tags.has(n.tagName)
			? n.tagName === "br"
				? "<br>"
				: `<${n.tagName}>${inner}</${n.tagName}>`
			: inner;
	}
	return render(tree).trim();
}
function articleBody(a) {
	const paragraphs = (s) =>
		[s]
			.flat()
			.filter(Boolean)
			.map((t) => "<p>" + html(t) + "</p>")
			.join("\n");
	const figure = (src, caption) =>
		src
			? `<figure><img src="${html(media(src))}" alt="${html(caption)}">${
					caption ? "<figcaption>" + html(caption) + "</figcaption>" : ""
			  }</figure>`
			: "";
	return [
		paragraphs(a.banner.description),
		...a.content.flatMap((b) => [
			b.title ? "<h2>" + html(b.title) + "</h2>" : "",
			paragraphs(b.text),
			figure(b.image?.img, b.image?.title),
			...(b.images || []).map((img) => figure(img.src, img.caption)),
			paragraphs(b.caption),
			b.video
				? `<p><a href="${html(media(b.video))}">${html(
						b.videoCaption || "Video",
				  )}</a></p>`
				: "",
		]),
		paragraphs([a.writer, a.time, a.origin].filter(Boolean).join(" · ")),
	]
		.filter(Boolean)
		.join("\n");
}
function buildSource(scope = "all") {
	if (!["all", "catalog", "news", "technical"].includes(scope))
		throw Error("Unknown scope");
	const rows = [];
	if (scope === "all" || scope === "catalog") {
		for (const c of read("listProducts.ts", "productsList")) {
			const group = slug(c.url);
			rows.push({
				kind: "categories",
				doc: {
					slug: group,
					name: c.title.trim(),
					description: c.description || "",
					imageUrl: media(c.image),
					isActive: false,
				},
			});
			for (const p of c.products) {
				if (
					!p.url.startsWith(c.url + "/") ||
					!Number.isSafeInteger(p.id) ||
					!Number.isSafeInteger(c.id)
				)
					throw Error("Invalid legacy key: " + p.url);
				const baseKey = slug(p.url.slice(c.url.length + 1));
				let key = baseKey;
				// Explicit historical CSV identities; never disambiguate by array position.
				if (
					group === "nhong-xich" &&
					key === "taimaha-wave-ez" &&
					[14, 16].includes(p.id)
				)
					key += "-" + p.id;
				const price =
					typeof p.price === "number" &&
					Number.isFinite(p.price) &&
					p.price >= 0
						? p.price
						: norm(p.price) === "liên hệ"
						? 0
						: null;
				if (price === null) throw Error("Unknown price format: " + p.url);
				const extra = p.specs
					? Object.entries(p.specs)
							.map(
								([k, v]) => `<tr><th>${html(k)}</th><td>${html(v)}</td></tr>`,
							)
							.join("")
					: "";
				rows.push({
					kind: "products",
					parent: group,
					...(baseKey !== key ? { ambiguousLegacySlug: baseKey } : {}),
					doc: {
						code: `WEB-${c.id}-${p.id}-${key.toUpperCase()}`,
						slug: key,
						name: p.name.trim(),
						shortDescription: p.shortDescription || "",
						descriptionHtml:
							cleanHtml(p.description) +
							(extra ? "<table><tbody>" + extra + "</tbody></table>" : ""),
						imageUrls: [
							...new Set(
								[p.image, ...(p.gallery || [])].filter(Boolean).map(media),
							),
						],
						sellPrice: price,
						unit: "",
						isActive: false,
					},
				});
			}
		}
	}
	for (const [type, group, label, files] of [
		["NEWS", "tin-tuc", "Tin tức", [["news.ts", "news"]]],
		[
			"TECHNICAL",
			"ky-thuat",
			"Kỹ thuật",
			[
				["technique.ts", "technique"],
				["techniqueV2.ts", "techniqueV2"],
			],
		],
	]) {
		if (scope !== "all" && scope !== type.toLowerCase()) continue;
		rows.push({
			kind: "contentCategories",
			doc: { slug: group, name: label, isActive: false },
		});
		for (const [file, name] of files)
			for (const a of read(file, name)) {
				rows.push({
					kind: "contents",
					parent: group,
					aliases: type === "NEWS" ? ["tin-" + a.id] : [],
					doc: {
						slug: routeSlug(a.title),
						type,
						title: a.title.trim(),
						excerpt: [a.banner.description].flat()[0] || a.banner.title || "",
						coverImageUrl: media(a.banner.image),
						contentHtml: articleBody(a),
						hashtags: a.tag || [],
						status: "DRAFT",
						requiresCustomerVerification: type === "TECHNICAL",
					},
				});
			}
	}
	const seen = new Set();
	for (const r of rows) {
		for (const [field, value] of [
			["slug", r.doc.slug],
			...(r.aliases || []).map((s) => ["slug", s]),
			...(r.doc.code ? [["code", r.doc.code]] : []),
			...(["categories", "contentCategories"].includes(r.kind)
				? [["name", r.doc.name]]
				: []),
		]) {
			const k = r.kind + ":" + field + ":" + norm(value);
			if (!value || seen.has(k)) throw Error("Ambiguous source key: " + k);
			seen.add(k);
		}
		if (
			!(r.doc.title || r.doc.name)?.trim() ||
			(r.kind === "contents" && !r.doc.contentHtml.trim())
		)
			throw Error("Incomplete source: " + r.doc.slug);
	}
	return rows;
}
module.exports = { buildSource, norm, slug };
