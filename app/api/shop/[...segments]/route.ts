import { NextResponse } from "next/server";
type Context = { params: { segments: string[] } };
async function forward(req: Request, { params }: Context) {
	const path = params.segments.join("/");
	const ok =
		req.method === "GET"
			? /^orders\/[\w-]+$/.test(path)
			: /^(customers\/verify|orders|orders\/[\w-]+\/payments\/simulate-success)$/.test(
					path,
			  );
	if (!ok)
		return NextResponse.json({ message: "Không tìm thấy." }, { status: 404 });
	const headers: Record<string, string> = {
		"Content-Type": "application/json",
	};
	const token = req.headers.get("X-Order-Token");
	if (token) headers["X-Order-Token"] = token;
	try {
		const base = (
			process.env.BACKEND_API_URL || "http://localhost:3000"
		).replace(/\/+$/, "");
		const res = await fetch(base + "/public/website/" + path, {
			method: req.method,
			headers,
			cache: "no-store",
			redirect: "error",
			signal: AbortSignal.timeout(12000),
			body: req.method === "POST" ? await req.text() : undefined,
		});
		return NextResponse.json(await res.json(), {
			status: res.status,
			headers: { "Cache-Control": "no-store" },
		});
	} catch {
		return NextResponse.json(
			{
				message:
					"Không liên lạc được với hệ thống đặt hàng. Nếu vừa gửi đơn, hãy liên hệ Phúc Long để kiểm tra trước khi thử lại.",
			},
			{ status: 502 },
		);
	}
}
export { forward as GET, forward as POST };
