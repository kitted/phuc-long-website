"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Loader2, PackageSearch } from "lucide-react";
import SubLayout from "@/app/subLayout";
import Footer from "@/app/components/footer";

const statusLabels: Record<string, string> = {
  PENDING: "Đã tiếp nhận",
  CONFIRMED: "Đã xác nhận",
  ASSIGNED: "Đã phân công",
  PROCESSING: "Đang xử lý",
  SHIPPING: "Đang giao hàng",
  COMPLETED: "Hoàn tất",
  CANCELLED: "Đã hủy",
};

export default function OrderTrackingPage() {
  const params = useParams();
  const code = String(params.code || "");
  const [order, setOrder] = useState<any>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem(`phuc-long-order-token:${code}`);
    if (!token) {
      setError("Không tìm thấy mã truy cập đơn hàng trên thiết bị này.");
      return;
    }
    fetch(`/api/orders/${encodeURIComponent(code)}`, { headers: { "X-Order-Token": token } })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.message);
        setOrder(result.data);
      })
      .catch((reason) => setError(reason.message || "Không thể tải đơn hàng."));
  }, [code]);

  return (
    <>
      <SubLayout>
        <main className="min-h-screen bg-[#f7f7f5] px-5 pb-20 pt-36 text-black">
          <div className="mx-auto max-w-3xl rounded-2xl bg-white p-7 shadow-lg sm:p-10">
            <div className="flex items-start gap-4">
              <PackageSearch className="h-10 w-10 text-blue-600" />
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-blue-600">Theo dõi đơn hàng</p>
                <h1 className="mt-2 text-3xl font-extrabold">{code}</h1>
              </div>
            </div>
            {!order && !error && <div className="flex justify-center py-16"><Loader2 className="h-8 w-8 animate-spin" /></div>}
            {error && <div className="mt-8 rounded-xl bg-red-50 p-5 font-semibold text-red-700">{error}</div>}
            {order && (
              <div className="mt-8">
                <div className="rounded-xl bg-blue-50 p-5">
                  <div className="flex items-center gap-2 text-lg font-extrabold text-blue-800">
                    <CheckCircle2 className="h-5 w-5" />
                    {statusLabels[order.status] || order.status}
                  </div>
                  <p className="mt-2 text-sm text-blue-700">Cập nhật gần nhất từ hệ thống Phúc Long</p>
                </div>
                <div className="mt-6 grid gap-4 rounded-xl border p-5 sm:grid-cols-2">
                  <p><strong>Khách hàng:</strong><br />{order.customerName}</p>
                  <p><strong>Điện thoại:</strong><br />{order.customerPhone}</p>
                  <p><strong>Thanh toán:</strong><br />{order.paymentMethod} — {order.paymentStatus}</p>
                  <p><strong>Tổng tiền:</strong><br />{Number(order.totalAmount || 0).toLocaleString("vi-VN")}₫</p>
                </div>
                <h2 className="mt-8 text-xl font-extrabold">Sản phẩm</h2>
                <div className="mt-4 divide-y rounded-xl border">
                  {order.items?.map((item: any) => (
                    <div key={item.productId} className="flex justify-between gap-4 p-4">
                      <div><strong>{item.productName}</strong><p className="mt-1 text-sm text-gray-500">{item.productCode} · {item.quantity} {item.unit}</p></div>
                      <strong>{Number(item.lineTotal || 0).toLocaleString("vi-VN")}₫</strong>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <Link href="/product" className="mt-8 inline-flex rounded-lg bg-black px-6 py-3 font-bold text-white">Xem thêm sản phẩm</Link>
          </div>
        </main>
      </SubLayout>
      <Footer />
    </>
  );
}
