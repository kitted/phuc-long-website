import { NextResponse } from "next/server";
import {
	cookieName,
	seal,
	ttl,
	type Profile,
} from "../../shop/customer-session";
const headers = { "Cache-Control": "private, no-store" };
const options = {
	httpOnly: true,
	secure: process.env.NODE_ENV === "production",
	sameSite: "lax" as const,
	path: "/",
};
export async function POST(req: Request) {
	if (!req.headers.get("Content-Type")?.startsWith("application/json"))
		return NextResponse.json(
			{ message: "Yêu cầu không hợp lệ." },
			{ status: 415, headers },
		);
	const body = await req.json().catch(() => null);
	if (
		typeof body?.customerCode !== "string" ||
		!body.customerCode.trim() ||
		body.customerCode.length > 100 ||
		typeof body.phone !== "string" ||
		!body.phone.trim() ||
		body.phone.length > 30
	)
		return NextResponse.json(
			{ message: "Vui lòng nhập mã khách hàng và số điện thoại." },
			{ status: 400, headers },
		);
	try {
		const base = (
			process.env.BACKEND_API_URL || "http://localhost:3000"
		).replace(/\/+$/, "");
		const res = await fetch(base + "/public/website/customers/verify", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				customerCode: body.customerCode.trim(),
				phone: body.phone.trim(),
			}),
			cache: "no-store",
			signal: AbortSignal.timeout(8000),
			redirect: "error",
		});
		if (!res.ok)
			return NextResponse.json(
				{
					message: [400, 401, 403, 404].includes(res.status)
						? "Mã khách hàng hoặc số điện thoại không khớp."
						: "Hệ thống xác minh tạm thời chưa sẵn sàng.",
				},
				{ status: res.status, headers },
			);
		const { data } = await res.json();
		if (
			typeof data?.customerCode !== "string" ||
			typeof data.customerName !== "string"
		)
			throw new Error("Invalid customer");
		const profile: Profile = {
			customerCode: data.customerCode,
			customerName: data.customerName,
			phone: body.phone.trim(),
			invoicePoints: Number(data.invoicePoints) || 0,
			productPoints: Number(data.productPoints) || 0,
		};
		const response = NextResponse.json({ data: profile }, { headers });
		response.cookies.set(cookieName, seal(profile), {
			...options,
			maxAge: ttl,
		});
		return response;
	} catch {
		return NextResponse.json(
			{
				message:
					"Chưa thể mở phiên khách hàng. Vui lòng liên hệ Phúc Long hoặc thử lại sau.",
			},
			{ status: 503, headers },
		);
	}
}
export async function DELETE() {
	const response = NextResponse.json({ ok: true }, { headers });
	response.cookies.set(cookieName, "", { ...options, maxAge: 0 });
	return response;
}
