"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, BookOpen, Gift, Loader2, LogOut, ShieldCheck, User } from "lucide-react";
import SubLayout from "@/app/subLayout";
import Footer from "@/app/components/footer";
import { useCustomerSession } from "@/app/context/customerSessionContext";

const UserRound = User;

export default function CustomerPage() {
  const { session, ready, verify, logout } = useCustomerSession();
  const [form, setForm] = useState({ customerCode: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await verify(form.customerCode, form.phone);
    } catch (value) {
      setError(value instanceof Error ? value.message : "Không thể xác minh khách hàng.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <><SubLayout><main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-white px-4 pb-20 pt-32 text-slate-950"><div className="mx-auto max-w-5xl"><div className="mb-10 max-w-3xl"><span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-800"><ShieldCheck className="h-4 w-4"/>Khu vực khách hàng Phúc Long</span><h1 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">Thông tin của bạn, ở một nơi.</h1><p className="mt-4 text-lg leading-8 text-slate-600">Xác minh một lần để xem thông tin khách hàng, điểm tích lũy và truy cập các bài viết kỹ thuật dành riêng cho khách hàng.</p></div>{!ready ? <div className="flex justify-center py-24"><Loader2 className="h-9 w-9 animate-spin text-blue-600"/></div> : session ? <div className="grid gap-6 lg:grid-cols-[1.4fr_.8fr]"><section className="overflow-hidden rounded-3xl bg-blue-950 text-white shadow-2xl"><div className="border-b border-white/10 p-7 sm:p-9"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start"><div className="flex items-center gap-4"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500"><UserRound className="h-7 w-7"/></div><div><p className="text-sm font-bold uppercase tracking-widest text-blue-400">{session.customer.tier}</p><h2 className="mt-1 text-2xl font-black">{session.customer.name}</h2><p className="mt-1 text-white/60">{session.customer.code} · {session.customer.phone}</p></div></div><BadgeCheck className="h-9 w-9 text-blue-400"/></div></div><div className="grid gap-px bg-white/10 sm:grid-cols-3"><div className="bg-blue-950 p-6"><p className="text-sm text-white/55">Tổng điểm</p><p className="mt-2 text-3xl font-black text-blue-400">{session.customer.points.toLocaleString("vi-VN")}</p></div><div className="bg-blue-950 p-6"><p className="text-sm text-white/55">Điểm hóa đơn</p><p className="mt-2 text-3xl font-black">{session.customer.invoicePoints.toLocaleString("vi-VN")}</p></div><div className="bg-blue-950 p-6"><p className="text-sm text-white/55">Điểm sản phẩm</p><p className="mt-2 text-3xl font-black">{session.customer.productPoints.toLocaleString("vi-VN")}</p></div></div><div className="p-7 text-sm text-white/55">Đã xác minh lúc {new Date(session.verifiedAt).toLocaleString("vi-VN")}. Phiên được giữ trong tab trình duyệt hiện tại.</div></section><aside className="space-y-4"><Link href="/technique" className="group block rounded-3xl border border-blue-200 bg-white p-6 shadow-lg transition hover:-translate-y-1"><BookOpen className="h-9 w-9 text-blue-600"/><h3 className="mt-5 text-xl font-black">Xem bài viết kỹ thuật</h3><p className="mt-2 leading-6 text-slate-600">Các bài bị khóa sẽ tự xác minh bằng phiên hiện tại.</p><span className="mt-5 inline-flex items-center gap-2 font-bold text-blue-700">Khám phá ngay <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1"/></span></Link><div className="rounded-3xl border bg-white p-6"><Gift className="h-8 w-8 text-red-500"/><p className="mt-3 font-bold">Điểm của bạn có thể được yêu cầu sử dụng khi đặt hàng.</p></div><button onClick={logout} className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 font-bold text-red-700 hover:bg-red-100"><LogOut className="h-4 w-4"/>Đăng xuất phiên khách hàng</button></aside></div> : <form onSubmit={submit} className="max-w-xl rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl sm:p-9"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700"><UserRound className="h-6 w-6"/></div><h2 className="mt-5 text-2xl font-black">Xác minh khách hàng cũ</h2><p className="mt-2 leading-7 text-slate-600">Nhập đúng thông tin đã đăng ký với Phúc Long.</p><label className="mt-6 block text-sm font-bold">Mã khách hàng<input required autoComplete="username" value={form.customerCode} onChange={event=>setForm({...form,customerCode:event.target.value})} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100" placeholder="Ví dụ: KH001"/></label><label className="mt-4 block text-sm font-bold">Số điện thoại<input required inputMode="tel" autoComplete="tel" value={form.phone} onChange={event=>setForm({...form,phone:event.target.value})} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100" placeholder="Số điện thoại đã đăng ký"/></label>{error && <p className="mt-4 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700">{error}</p>}<button disabled={loading} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 font-black text-white hover:bg-blue-700 disabled:opacity-60">{loading?<Loader2 className="h-5 w-5 animate-spin"/>:<ShieldCheck className="h-5 w-5"/>}Xác minh và lưu phiên</button><p className="mt-4 text-center text-xs leading-5 text-slate-500">Thông tin chỉ được lưu trong sessionStorage và tự xóa khi đóng tab.</p></form>}</div></main></SubLayout><Footer/></>
  );
}
