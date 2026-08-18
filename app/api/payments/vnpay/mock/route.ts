import { NextResponse } from "next/server";
import { backendError, backendRequest } from "@/app/lib/backend";

export async function POST(request: Request) {
  const body = await request.json();
  if (!body.orderCode || !body.accessToken) {
    return NextResponse.json(
      { message: "Đơn hàng cần được xác nhận giá trước khi thanh toán." },
      { status: 400 }
    );
  }
  try {
    const result = await backendRequest(
      `/public/website/orders/${encodeURIComponent(body.orderCode)}/payments/simulate-success`,
      { method: "POST", headers: { "X-Order-Token": body.accessToken } }
    );
    return NextResponse.json(result);
  } catch (error) {
    const detail = backendError(error);
    return NextResponse.json({ message: detail.message }, { status: detail.status });
  }
}
