// Run after npm run build. Both servers bind only to loopback; no live orders.
const assert = require("node:assert/strict");
const { createServer } = require("node:http");
const { spawn } = require("node:child_process");
const { once } = require("node:events");
const { setTimeout: delay } = require("node:timers/promises");
const id = "689c1234567890abcdef1234",
	categoryId = "689c1234567890abcdef1235";
const product = {
	id,
	name: "Dầu nhớt cửa hàng thử",
	slug: "dau-thu",
	categoryId,
	sellPrice: 150000,
	code: "WEB-TEST",
	available: true,
	imageUrls: [],
};
const order = {
	code: "WEB-TEST",
	totalAmount: 300000,
	paymentMethod: "VNPAY_SIMULATED",
	status: "PENDING",
	paymentStatus: "UNPAID",
};
let placed = 0,
	app;
const fixture = createServer(async (req, res) => {
	const path = new URL(req.url, "http://localhost").pathname;
	let data,
		status = 200;
	if (path === "/public/website/categories")
		data = [{ id: categoryId, slug: "dau-nhon", name: "Dầu nhờn" }];
	else if (path === "/public/website/products") data = [product];
	else if (path === "/public/website/products/" + id) data = product;
	else if (path === "/public/website/customers/verify") {
		const chunks = [];
		for await (const c of req) chunks.push(c);
		const b = JSON.parse(Buffer.concat(chunks));
		if (b.customerCode === "TEST" && b.phone === "0900000000")
			data = {
				customerCode: "TEST",
				customerName: "Khách thử",
				invoicePoints: 5,
				productPoints: 3,
			};
		else status = 401;
	} else if (path === "/public/website/orders" && req.method === "POST") {
		const chunks = [];
		for await (const c of req) chunks.push(c);
		const body = JSON.parse(Buffer.concat(chunks));
		assert.deepEqual(body.items, [{ productId: id, quantity: 2 }]);
		placed++;
		data = { order, accessToken: "fixture-only" };
	} else if (path.startsWith("/public/website/orders/WEB-TEST")) {
		if (req.headers["x-order-token"] !== "fixture-only") status = 401;
		else {
			if (path.endsWith("/simulate-success") && req.method === "POST")
				order.paymentStatus = "PAID_SIMULATED";
			data = order;
		}
	} else status = 404;
	res.writeHead(status, { "Content-Type": "application/json" });
	res.end(JSON.stringify({ data, meta: { totalPages: 1 } }));
});
async function listen(server) {
	server.listen(0, "127.0.0.1");
	await once(server, "listening");
	return server.address().port;
}
(async () => {
	const backendPort = await listen(fixture);
	const slot = createServer();
	const port = await listen(slot);
	await new Promise((resolve) => slot.close(resolve));
	app = spawn(
		process.execPath,
		[
			require.resolve("next/dist/bin/next"),
			"start",
			"-H",
			"127.0.0.1",
			"-p",
			String(port),
		],
		{
			env: {
				...process.env,
				BACKEND_API_URL: "http://127.0.0.1:" + backendPort,
				WEBSITE_SESSION_SECRET: require("node:crypto")
					.randomBytes(32)
					.toString("hex"),
			},
			stdio: ["ignore", "ignore", "inherit"],
		},
	);
	const base = "http://127.0.0.1:" + port;
	for (let n = 0; n < 80; n++) {
		try {
			if ((await fetch(base + "/robots.txt")).ok) break;
		} catch {}
		await delay(100);
	}
	async function page(path, expected) {
		const r = await fetch(base + path);
		assert.equal(r.status, 200, path);
		assert.ok(
			(await r.text()).includes(expected),
			path + " missing " + expected,
		);
	}
	await page("/home", "shop-hero-plate");
	await page("/product?q=dau", "Dầu nhớt cửa hàng thử");
	await page("/product/dau-nhon/dau-thu", "application/ld+json");
	await page("/sitemap.xml", "/product/dau-nhon/dau-thu");
	await page("/cart", "Giỏ hàng của bạn");
	const techniquePath =
		"/technique/xang-e5-la-gi-va-tuong-lai-se-ra-sao-khi-kinh-te-bien-ong";
	const title = "XĂNG E5 LÀ GÌ?";
	for (const path of ["/technique", techniquePath]) {
		const guest = await (await fetch(base + path)).text();
		assert.ok(guest.includes("Xác minh khách hàng"));
		assert.ok(!guest.includes(title));
	}
	const login = (phone) =>
		fetch(base + "/api/customer-session", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ customerCode: "TEST", phone }),
		});
	const rejected = await login("0000000000");
	assert.equal(rejected.status, 401);
	assert.equal(rejected.headers.get("set-cookie"), null);
	const auth = await login("0900000000");
	assert.equal(auth.status, 200);
	const cookie = auth.headers.get("set-cookie");
	assert.match(cookie, /HttpOnly/i);
	assert.doesNotMatch(cookie, /0900000000/);
	const cookieHeader = { Cookie: cookie.split(";")[0] };
	const list = await (
		await fetch(base + "/technique?search="+encodeURIComponent(title), { headers: cookieHeader })
	).text();
	assert.ok(list.includes(title));
	const article = await fetch(base + techniquePath, { headers: cookieHeader });
	assert.equal(article.status, 200);
	assert.ok((await article.text()).includes(title));
	const logout = await fetch(base + "/api/customer-session", {
		method: "DELETE",
		headers: cookieHeader,
	});
	assert.match(logout.headers.get("set-cookie"), /Max-Age=0/i);
	const options = {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			customerName: "TEST",
			customerType: "NEW",
			customerPhone: "0900000000",
			deliveryAddress: "TEST",
			paymentMethod: "VNPAY_SIMULATED",
			items: [{ productId: id, quantity: 2 }],
		}),
	};
	const create = await fetch(base + "/api/shop/orders", options);
	assert.equal(create.status, 200);
	const { data } = await create.json();
	assert.equal(data.order.totalAmount, 300000);
	const headers = { "X-Order-Token": data.accessToken };
	assert.equal((await fetch(base + "/api/shop/orders/WEB-TEST")).status, 401);
	assert.equal(
		(await fetch(base + "/api/shop/orders/WEB-TEST", { headers })).status,
		200,
	);
	const paid = await fetch(
		base + "/api/shop/orders/WEB-TEST/payments/simulate-success",
		{ method: "POST", headers },
	);
	assert.equal((await paid.json()).data.paymentStatus, "PAID_SIMULATED");
	assert.equal(placed, 1);
	console.log(
		"PASS: catalogue, product SEO, verified account, protected articles, cart, order token and simulated payment.",
	);
})()
	.catch((e) => {
		console.error(e);
		process.exitCode = 1;
	})
	.finally(() => {
		app?.kill();
		fixture.close();
		fixture.closeAllConnections();
	});
