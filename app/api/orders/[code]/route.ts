import { NextResponse } from "next/server";
import { backendError, backendRequest } from "@/app/lib/backend";

export async function GET(request: Request, { params }: { params: { code: string } }) {
  const token = request.headers.get("x-order-token") || "";
  try {
    const result = await backendRequest(`/public/website/orders/${encodeURIComponent(params.code)}`, {
      headers: { "X-Order-Token": token },
    });
    return NextResponse.json(result);
  } catch (error) {
    const detail = backendError(error);
    return NextResponse.json({ message: detail.message }, { status: detail.status });
  }
}
