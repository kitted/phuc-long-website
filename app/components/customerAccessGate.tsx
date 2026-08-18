"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { BookOpen, Loader2, LockKeyhole, ShieldCheck } from "lucide-react";
import SubLayout from "@/app/subLayout";
import Footer from "@/app/components/footer";
import { useCustomerSession } from "@/app/context/customerSessionContext";

export default function CustomerAccessGate({ children }: { children: React.ReactNode }) {
  const { session, ready, verify } = useCustomerSession();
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

  if (!ready) {
    return <><SubLayout><main className="flex min-h-screen items-center justify-center text-slate-950 bg-white pt-24 text-blue-950"><div className="text-center"><Loader2 className="mx-auto h-10 w-10 animate-spin text-blue-400"/><p className="mt-4 font-bold">Đang kiểm tra quyền truy cập…</p></div></main></SubLayout><Footer/></>;
  }

  if (session) return <>{children}</>;

  return (
    <><SubLayout><main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-white px-4 pb-20 pt-32 text-blue-950"><div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-2"><section><span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-bold text-red-700 ring-1 ring-red-200"><LockKeyhole className="h-4 w-4"/>Nội dung được bảo vệ</span><h1 className="mt-6 text-4xl font-black leading-tight sm:text-6xl">Trang kỹ thuật dành riêng cho khách hàng cũ.</h1><p className="mt-5 text-lg leading-8 text-slate-600">Vui lòng xác minh mã khách hàng và số điện thoại đã đăng ký với Phúc Long. Danh sách và nội dung bài viết sẽ chỉ hiển thị sau khi xác minh thành công.</p><div className="mt-7 flex items-center gap-3 text-sm text-blue-700"><ShieldCheck className="h-5 w-5"/>Phiên được xác minh lại với hệ thống khi tải trang</div></section><form onSubmit={submit} className="rounded-3xl bg-white p-7 text-slate-950 shadow-2xl sm:p-9"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700"><BookOpen className="h-6 w-6"/></div><h2 className="mt-5 text-2xl font-black">Xác minh để tiếp tục</h2><label className="mt-6 block text-sm font-bold">Mã khách hàng<input required autoFocus autoComplete="username" value={form.customerCode} onChange={event=>setForm({...form,customerCode:event.target.value})} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100" placeholder="Ví dụ: KH001"/></label><label className="mt-4 block text-sm font-bold">Số điện thoại<input required inputMode="tel" autoComplete="tel" value={form.phone} onChange={event=>setForm({...form,phone:event.target.value})} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100" placeholder="Số điện thoại đã đăng ký"/></label>{error && <p className="mt-4 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700">{error}</p>}<button disabled={loading} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 font-black text-white hover:bg-blue-700 disabled:opacity-60">{loading?<Loader2 className="h-5 w-5 animate-spin"/>:<ShieldCheck className="h-5 w-5"/>}Xác minh khách hàng cũ</button><Link href="/customer" className="mt-5 block text-center text-sm font-bold text-blue-700 hover:underline">Xem khu vực khách hàng</Link></form></div></main></SubLayout><Footer/></>
  );
}
