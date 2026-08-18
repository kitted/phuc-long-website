import { NextResponse } from "next/server";
import { backendError, backendRequest } from "@/app/lib/backend";

export async function POST(request: Request) {
  const body = await request.json();
  const customerCode = body.customerCode || body.code;
  if (!customerCode || !body.phone) {
    return NextResponse.json(
      { message: "Vui lòng nhập mã khách hàng và số điện thoại." },
      { status: 400 }
    );
  }
  try {
    const result = await backendRequest("/public/website/customers/verify", {
      method: "POST",
      body: JSON.stringify({ customerCode, phone: body.phone }),
    });
    const value = result.data;
    return NextResponse.json({
      data: {
        id: value.customerId,
        code: value.customerCode,
        name: value.customerName,
        phone: value.phone,
        address: "",
        points: Number(value.invoicePoints || 0) + Number(value.productPoints || 0),
        invoicePoints: Number(value.invoicePoints || 0),
        productPoints: Number(value.productPoints || 0),
        tier: "Khách hàng hiện hữu",
      },
    });
  } catch (error) {
    const detail = backendError(error);
    return NextResponse.json({ message: detail.message }, { status: detail.status });
  }
}
