import { NextResponse } from "next/server";

const backendUrl = (process.env.BACKEND_API_URL || "http://localhost:3001").replace(/\/$/, "");

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const response = await fetch(`${backendUrl}/public/website/analytics/events`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": request.headers.get("user-agent") || "",
        Referer: request.headers.get("referer") || "",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    const result = await response.json().catch(() => ({}));
    return NextResponse.json(result, { status: response.status });
  } catch {
    return NextResponse.json({ message: "Không thể ghi nhận lượt truy cập" }, { status: 502 });
  }
}
