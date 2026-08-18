"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { BadgeCheck, CheckCircle2, ChevronLeft, Gift, Loader2, Search, ShieldCheck, User, Users } from "lucide-react";
import SubLayout from "../subLayout";
import Footer from "../components/footer";
import { useCart } from "../context/cartContext";
import type { CustomerType, ExistingCustomer } from "../lib/commerce";

export default function CheckoutPage() {
  const { items, clearCart } = useCart();
  const [customerType, setCustomerType] = useState<CustomerType>("new");
  const [lookup, setLookup] = useState({ code: "", phone: "" });
  const [customer, setCustomer] = useState<ExistingCustomer | null>(null);
  const [lookupError, setLookupError] = useState("");
  const [orderError, setOrderError] = useState("");
  const [loading, setLoading] = useState(false);
  const [usePoints, setUsePoints] = useState(false);
  const [order, setOrder] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "VNPAY_SIMULATED">("COD");
  const [paymentMessage, setPaymentMessage] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "", note: "" });

  const lookupCustomer = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setLookupError("");
    const response = await fetch("/api/customers/lookup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lookup),
    });
    const result = await response.json();
    setLoading(false);
    if (!response.ok) {
      setCustomer(null);
      setLookupError(result.message);
      return;
    }
    setCustomer(result.data);
  };

  const submitOrder = async (event: FormEvent) => {
    event.preventDefault();
    setOrderError("");
    if (items.length === 0) {
      setOrderError("Giỏ hàng đang trống.");
      return;
    }
    if (customerType === "new" && (!form.name.trim() || !form.phone.trim() || !form.address.trim())) {
      setOrderError("Vui lòng nhập họ tên, số điện thoại và địa chỉ giao hàng.");
      return;
    }
    if (customerType === "existing" && !customer) {
      setLookupError("Vui lòng xác thực thông tin khách hàng cũ trước.");
      return;
    }
    setLoading(true);
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerType,
        customer: customerType === "existing" ? { ...customer, address: form.address, email: form.email } : form,
        items,
        usePoints: customerType === "existing" && usePoints,
        note: form.note,
        paymentMethod,
      }),
    });
    const result = await response.json();
    setLoading(false);
    if (response.ok) {
      setOrder(result.data);
      localStorage.setItem(`phuc-long-order-token:${result.data.orderCode}`, result.data.accessToken);
      clearCart();
    }
  };

  const simulatePayment = async () => {
    if (!order?.accessToken) return;
    setLoading(true);
    const response = await fetch("/api/payments/vnpay/mock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderCode: order.orderCode, accessToken: order.accessToken }),
    });
    const result = await response.json();
    setLoading(false);
    if (response.ok) {
      setOrder({ ...order, ...result.data, paymentStatus: "PAID_SIMULATED" });
      setPaymentMessage("Thanh toán VNPAY giả lập thành công.");
    } else setPaymentMessage(result.message || "Thanh toán giả lập chưa thành công.");
  };

  if (order) {
    return (
      <><SubLayout><main className="min-h-screen bg-[#f7f7f5] px-5 pb-20 pt-36 text-black"><div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 text-center shadow-xl sm:p-12"><CheckCircle2 className="mx-auto h-16 w-16 text-blue-500" /><p className="mt-6 text-sm font-bold uppercase tracking-widest text-blue-600">Đặt hàng thành công</p><h1 className="mt-3 text-3xl font-extrabold">Mã đơn {order.orderCode}</h1><p className="mt-4 leading-7 text-gray-600">{order.message}</p><div className="mt-7 rounded-xl bg-red-50 p-5 text-left text-sm leading-6 text-red-900"><strong>Trạng thái đơn:</strong> {order.status}<br/><strong>Thanh toán:</strong> {order.paymentStatus}<br/><strong>Tổng tiền:</strong> {Number(order.totalAmount || 0).toLocaleString("vi-VN")}₫</div>{order.paymentMethod === "VNPAY_SIMULATED" && order.paymentStatus !== "PAID_SIMULATED" && <button onClick={simulatePayment} disabled={loading} className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-3.5 font-bold text-white disabled:opacity-60">{loading && <Loader2 className="h-4 w-4 animate-spin"/>}Thanh toán VNPAY giả lập</button>}{paymentMessage && <p className="mt-4 font-semibold text-blue-600">{paymentMessage}</p>}<div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Link href={`/order/${order.orderCode}`} className="inline-flex rounded-lg bg-blue-600 px-6 py-3.5 font-bold text-white">Theo dõi đơn hàng</Link><Link href="/product" className="inline-flex rounded-lg bg-black px-6 py-3.5 font-bold text-white">Tiếp tục xem sản phẩm</Link></div></div></main></SubLayout><Footer /></>
    );
  }

  return (
    <><SubLayout><main className="min-h-screen bg-[#f7f7f5] px-4 pb-20 pt-32 text-black sm:px-8"><div className="mx-auto max-w-7xl"><Link href="/product" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold"><ChevronLeft className="h-4 w-4" />Tiếp tục mua hàng</Link><div className="grid gap-7 lg:grid-cols-[1fr_420px]">
      <form onSubmit={submitOrder} className="space-y-6">
        <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8"><p className="text-sm font-bold uppercase tracking-widest text-blue-600">Bước 1</p><h1 className="mt-2 text-3xl font-extrabold">Thông tin khách hàng</h1><div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button type="button" onClick={() => { setCustomerType("new"); setCustomer(null); }} className={`rounded-xl border-2 p-5 text-left ${customerType === "new" ? "border-blue-500 bg-blue-50" : "border-gray-200"}`}><User className="h-6 w-6"/><strong className="mt-3 block">Khách hàng mới</strong><span className="mt-1 block text-sm text-gray-500">Tạo hồ sơ tự động khi đặt đơn</span></button>
          <button type="button" onClick={() => setCustomerType("existing")} className={`rounded-xl border-2 p-5 text-left ${customerType === "existing" ? "border-blue-500 bg-blue-50" : "border-gray-200"}`}><Users className="h-6 w-6"/><strong className="mt-3 block">Khách hàng cũ</strong><span className="mt-1 block text-sm text-gray-500">Tra cứu thông tin và điểm tích lũy</span></button>
        </div>
        {customerType === "existing" ? <div className="mt-6"><div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]"><input value={lookup.code} onChange={e=>setLookup({...lookup,code:e.target.value})} className="rounded-lg border px-4 py-3" placeholder="Mã khách hàng"/><input value={lookup.phone} onChange={e=>setLookup({...lookup,phone:e.target.value})} className="rounded-lg border px-4 py-3" placeholder="Số điện thoại"/><button type="button" onClick={lookupCustomer} className="inline-flex items-center justify-center gap-2 rounded-lg bg-black px-5 py-3 font-bold text-white"><Search className="h-4 w-4"/>Tra cứu</button></div>{lookupError && <p className="mt-3 text-sm font-semibold text-red-600">{lookupError}</p>}{customer && <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50 p-5"><div className="flex items-center gap-2 font-bold text-blue-800"><BadgeCheck className="h-5 w-5"/>Đã xác thực khách hàng</div><div className="mt-4 grid gap-2 text-sm sm:grid-cols-2"><p><strong>Tên:</strong> {customer.name}</p><p><strong>Mã:</strong> {customer.code}</p><p><strong>Hạng:</strong> {customer.tier}</p><p><strong>Điểm:</strong> {customer.points.toLocaleString("vi-VN")}</p></div><label className="mt-5 flex cursor-pointer items-start gap-3 rounded-lg bg-white p-4"><input type="checkbox" checked={usePoints} onChange={e=>setUsePoints(e.target.checked)} className="mt-1 h-4 w-4"/><span><strong className="flex items-center gap-2"><Gift className="h-4 w-4"/>Dùng điểm đổi quà</strong><small className="mt-1 block text-gray-500">Admin sẽ liên hệ xác nhận quà và số điểm sử dụng.</small></span></label></div>}</div> : <div className="mt-6 grid gap-4 sm:grid-cols-2"><input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="rounded-lg border px-4 py-3" placeholder="Họ tên / Tên cửa hàng *"/><input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} className="rounded-lg border px-4 py-3" placeholder="Số điện thoại *"/></div>}
        <div className="mt-5 grid gap-4 sm:grid-cols-2"><input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="rounded-lg border px-4 py-3" placeholder="Email"/><input required value={form.address} onChange={e=>setForm({...form,address:e.target.value})} className="rounded-lg border px-4 py-3" placeholder="Địa chỉ giao hàng *"/></div></section>
        <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8"><p className="text-sm font-bold uppercase tracking-widest text-blue-600">Bước 2</p><h2 className="mt-2 text-2xl font-extrabold">Thanh toán & ghi chú</h2><div className="mt-5 grid gap-3 sm:grid-cols-2"><button type="button" onClick={()=>setPaymentMethod("COD")} className={`rounded-xl border-2 p-4 text-left ${paymentMethod === "COD" ? "border-blue-500 bg-blue-50" : "border-gray-200"}`}><strong>Thanh toán khi nhận hàng</strong><span className="mt-1 block text-sm text-gray-500">COD</span></button><button type="button" onClick={()=>setPaymentMethod("VNPAY_SIMULATED")} className={`rounded-xl border-2 p-4 text-left ${paymentMethod === "VNPAY_SIMULATED" ? "border-blue-500 bg-blue-50" : "border-gray-200"}`}><strong>VNPAY giả lập</strong><span className="mt-1 block text-sm text-gray-500">Môi trường thử nghiệm</span></button></div><textarea value={form.note} onChange={e=>setForm({...form,note:e.target.value})} rows={4} className="mt-5 w-full rounded-lg border p-4" placeholder="Dòng xe, yêu cầu giao hàng hoặc thông tin cần tư vấn..."/></section>
      </form>
      <aside className="h-fit rounded-2xl bg-black p-6 text-white shadow-xl lg:sticky lg:top-28"><h2 className="text-2xl font-extrabold">Đơn hàng của bạn</h2><div className="mt-6 space-y-4">{items.map(item=><div key={item.productId} className="flex gap-3 border-b border-white/15 pb-4"><img src={item.image} alt="" className="h-16 w-16 rounded-lg bg-white object-contain"/><div className="flex-1"><p className="line-clamp-2 font-bold">{item.name}</p><p className="mt-1 text-sm text-white/60">Số lượng: {item.quantity}</p><p className="mt-1 text-sm font-semibold text-blue-400">{item.priceLabel}</p></div></div>)}</div>{items.length === 0 ? <div className="mt-6 rounded-xl bg-white/10 p-5 text-center text-white/70">Giỏ hàng đang trống.</div> : <><div className="mt-6 rounded-xl bg-red-400/10 p-4 text-sm leading-6 text-red-200">Đây là đơn yêu cầu báo giá. BO sẽ xác nhận giá, tồn kho và phương thức giao hàng trước khi thanh toán.</div><div className="mt-5 flex items-center gap-2 text-sm text-white/70"><ShieldCheck className="h-4 w-4 text-blue-400"/>VNPAY đang ở chế độ giả lập an toàn</div>{orderError && <p className="mt-4 rounded-lg bg-red-500/15 p-3 text-sm font-semibold text-red-200">{orderError}</p>}<button onClick={submitOrder as any} disabled={loading} className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-500 px-5 py-4 font-extrabold text-white hover:bg-blue-600 disabled:opacity-60">{loading?<Loader2 className="h-5 w-5 animate-spin"/>:<CheckCircle2 className="h-5 w-5"/>}Gửi đơn hàng</button></>}</aside>
    </div></div></main></SubLayout><Footer /></>
  );
}
