const path = require("node:path");
const { buildSource } = require("./website-seed/source.cjs");
const { plan, applyPlan } = require("./website-seed/plan.cjs");
const { openStore } = require("./website-seed/mongo.cjs");
function args(argv) {
	const opts = {
			mode: "source",
			scope: "all",
			beRoot: path.resolve(__dirname, "../../phuclong-BE"),
		},
		seen = new Set();
	for (let i = 0; i < argv.length; i++) {
		const k = argv[i];
		if (seen.has(k)) throw Error("Repeated option " + k);
		seen.add(k);
		if (k === "--plan" || k === "--apply") {
			if (opts.mode !== "source") throw Error("Choose one mode");
			opts.mode = k.slice(2);
		} else if (k === "--writes-paused") opts.paused = true;
		else if (["--scope", "--db", "--be-root", "--confirm"].includes(k)) {
			const v = argv[++i];
			if (!v || v.startsWith("--")) throw Error("Missing value: " + k);
			opts[
				{
					"--scope": "scope",
					"--db": "dbName",
					"--be-root": "beRoot",
					"--confirm": "expected",
				}[k]
			] = v;
		} else throw Error("Unknown option " + k);
	}
	if (opts.mode !== "source" && !opts.dbName)
		throw Error("Database mode requires explicit --db");
	if (
		opts.mode === "apply" &&
		(!opts.paused || !/^[a-f0-9]{64}$/.test(opts.expected || ""))
	)
		throw Error(
			"--apply requires --writes-paused and --confirm <digest-from-plan>",
		);
	if (opts.mode !== "apply" && (opts.expected || opts.paused))
		throw Error("Write confirmation is allowed only with --apply");
	return opts;
}
async function main(argv) {
	const o = args(argv),
		rows = buildSource(o.scope);
	if (o.mode === "source")
		return {
			mode: "offline-source-check",
			scope: o.scope,
			counts: rows.reduce(
				(m, r) => ((m[r.kind] = (m[r.kind] || 0) + 1), m),
				{},
			),
			writes: 0,
		};
	const uri = process.env.WEBSITE_SEED_MONGO_URI;
	if (!uri)
		throw Error(
			"Set WEBSITE_SEED_MONGO_URI explicitly; no application .env is loaded.",
		);
	const store = await openStore({ ...o, rows, uri });
	try {
		if (o.mode === "plan") {
			const report = await store.transaction(async (tx) =>
				plan(rows, await tx.read(), store.target),
			);
			if (report.counts.conflict) process.exitCode = 2;
			return { mode: "read-only-plan", ...report };
		}
		return {
			mode: "committed",
			target: store.target,
			...(await applyPlan({ ...store, rows, expected: o.expected })),
		};
	} finally {
		await store.close();
	}
}
if (require.main === module)
	main(process.argv.slice(2))
		.then((r) => console.log(JSON.stringify(r, null, 2)))
		.catch((e) => {
			// Driver error messages can contain connection details. Never echo the URI or credential.
			const msg = String(e.message || "Import failed").replace(
				/mongodb(?:\+srv)?:\/\/\S+/gi,
				"[Mongo URI hidden]",
			);
			console.error("Website seed:", msg);
			process.exitCode = 1;
		});
module.exports = { args };
