import { NextResponse } from "next/server";

const backendUrl = (process.env.BACKEND_API_URL || "http://localhost:3001").replace(/\/$/, "");

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const response = await fetch(`${backendUrl}/public/website/analytics/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    const result = await response.json().catch(() => ({}));
    return NextResponse.json(result, { status: response.status });
  } catch {
    return NextResponse.json({ message: "Không thể gửi thông tin. Vui lòng thử lại." }, { status: 502 });
  }
}
