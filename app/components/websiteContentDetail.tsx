"use client";

import { FormEvent, useEffect, useState } from "react";
import { LockKeyhole, Loader2, ShieldCheck } from "lucide-react";
import SubLayout from "@/app/subLayout";
import Footer from "@/app/components/footer";
import Link from "next/link";
import { useCustomerSession } from "@/app/context/customerSessionContext";

export default function WebsiteContentDetail({ slug, fallbackType }: { slug: string; fallbackType: "news" | "technique" }) {
  const [content, setContent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [credentials, setCredentials] = useState({ customerCode: "", phone: "" });
  const { session, verify } = useCustomerSession();

  const load = async () => {
    setLoading(true);
    const response = await fetch(`/api/contents/${encodeURIComponent(slug)}`);
    const result = await response.json();
    setLoading(false);
    if (response.ok) setContent(result.data);
    else setError(result.message || "Không tìm thấy nội dung.");
  };

  useEffect(() => { load(); }, [slug]);

  const unlockWithCredentials = async (accessCredentials: { customerCode: string; phone: string }) => {
    setLoading(true);
    setError("");
    const response = await fetch(`/api/contents/${encodeURIComponent(slug)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(accessCredentials),
    });
    const result = await response.json();
    setLoading(false);
    if (response.ok) setContent(result.data);
    else setError(result.message || "Không thể xác minh khách hàng.");
  };

  const unlock = async (event: FormEvent) => {
    event.preventDefault();
    try {
      await verify(credentials.customerCode, credentials.phone);
      await unlockWithCredentials(credentials);
    } catch (value) {
      setLoading(false);
      setError(value instanceof Error ? value.message : "Không thể xác minh khách hàng.");
    }
  };

  useEffect(() => {
    if (content && !content.contentHtml && session?.credentials && !loading) {
      unlockWithCredentials(session.credentials);
    }
  }, [content?.id, content?.contentHtml, session?.verifiedAt]);

  return (
    <><SubLayout><main className="min-h-screen bg-white px-5 pb-20 pt-36 text-black"><article className="mx-auto w-full max-w-3xl overflow-hidden">{loading && !content && <div className="flex justify-center py-24"><Loader2 className="h-9 w-9 animate-spin"/></div>}{error && !content && <div className="rounded-xl bg-red-50 p-5 font-semibold text-red-700">{error}</div>}{content && <><div className="mb-8"><p className="text-sm font-bold uppercase tracking-widest text-blue-600">{content.type === "TECHNICAL" ? "Kỹ thuật" : "Tin tức"}</p><h1 className="mt-3 break-words text-4xl font-extrabold leading-tight sm:text-5xl">{content.title}</h1><p className="mt-4 text-lg leading-8 text-gray-500">{content.excerpt}</p><div className="mt-5 flex flex-wrap gap-2">{content.hashtags?.map((tag:string)=><span key={tag} className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">#{tag}</span>)}</div></div>{content.coverImageUrl && <img src={content.coverImageUrl} alt={content.title} className="mb-9 max-h-[520px] w-full rounded-2xl object-cover"/>}{content.contentHtml ? <div className="cms-content prose max-w-none" dangerouslySetInnerHTML={{ __html: content.contentHtml }}/> : session ? <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8 text-center"><Loader2 className="mx-auto h-8 w-8 animate-spin text-blue-600"/><p className="mt-4 font-bold">Đang mở bài viết bằng phiên của {session.customer.name}…</p>{error && <p className="mt-3 text-sm font-semibold text-red-600">{error}</p>}</div> : <form onSubmit={unlock} className="rounded-2xl border border-red-200 bg-red-50 p-6 text-black sm:p-8"><LockKeyhole className="h-9 w-9 text-red-600"/><h2 className="mt-4 text-2xl font-extrabold">Nội dung dành cho khách hàng Phúc Long</h2><p className="mt-2 leading-7 text-gray-600">Nhập mã khách hàng và số điện thoại đã đăng ký. Sau khi xác minh, phiên sẽ dùng cho các bài kỹ thuật khác trong tab này.</p><div className="mt-6 grid gap-3 sm:grid-cols-2"><input required value={credentials.customerCode} onChange={e=>setCredentials({...credentials,customerCode:e.target.value})} className="min-w-0 rounded-lg border bg-white px-4 py-3" placeholder="Mã khách hàng"/><input required value={credentials.phone} onChange={e=>setCredentials({...credentials,phone:e.target.value})} className="min-w-0 rounded-lg border bg-white px-4 py-3" placeholder="Số điện thoại"/></div>{error && <p className="mt-3 font-semibold text-red-600">{error}</p>}<div className="mt-5 flex flex-wrap items-center gap-4"><button disabled={loading} className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 hover:bg-blue-700 font-bold text-white disabled:opacity-60">{loading?<Loader2 className="h-4 w-4 animate-spin"/>:<ShieldCheck className="h-4 w-4"/>}Xác minh và mở bài viết</button><Link href="/customer" className="font-bold text-blue-700 hover:underline">Đến khu vực khách hàng</Link></div></form>}</>}</article></main></SubLayout><Footer /></>
  );
}
