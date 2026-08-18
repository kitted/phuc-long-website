import { NextResponse } from "next/server";
import { backendError, backendRequest } from "@/app/lib/backend";
import { isMongoObjectId } from "@/app/lib/commerce";

export async function POST(request: Request) {
  const body = await request.json();
  if (!Array.isArray(body.items) || body.items.length === 0) {
    return NextResponse.json({ message: "Giỏ hàng đang trống." }, { status: 400 });
  }
  const invalidProductIds = body.items
    .map((item: any) => String(item?.productId || ""))
    .filter((productId: string) => !isMongoObjectId(productId));
  if (invalidProductIds.length > 0) {
    return NextResponse.json(
      {
        code: "INVALID_PRODUCT_ID",
        message: "Giỏ hàng chứa sản phẩm cũ. Vui lòng xóa sản phẩm và thêm lại từ danh mục mới.",
        invalidProductIds,
      },
      { status: 400 }
    );
  }

  try {
    const customer = body.customer || {};
    const payload = {
      customerType: body.customerType === "existing" ? "EXISTING" : "NEW",
      customerCode: body.customerType === "existing" ? customer.code : undefined,
      customerName: customer.name,
      customerPhone: customer.phone,
      customerEmail: customer.email || undefined,
      deliveryAddress: customer.address || body.deliveryAddress || "Đang cập nhật",
      customerNote: [body.note, body.usePoints ? "Khách yêu cầu dùng điểm đổi quà" : ""].filter(Boolean).join(" — ") || undefined,
      paymentMethod: body.paymentMethod || "COD",
      items: body.items.map((item: any) => ({ productId: String(item.productId), quantity: Number(item.quantity) })),
    };
    const result = await backendRequest("/public/website/orders", { method: "POST", body: JSON.stringify(payload) });
    const order = result.data.order;
    return NextResponse.json({
      data: {
        ...order,
        orderCode: order.code,
        customerCode: order.customerCode || customer.code,
        accessToken: result.data.accessToken,
        simulatedPayment: result.data.simulatedPayment,
        message: "Đơn hàng đã được tạo và chuyển đến Phúc Long xử lý.",
      },
    });
  } catch (error) {
    const detail = backendError(error);
    return NextResponse.json({ message: detail.message }, { status: detail.status });
  }
}
