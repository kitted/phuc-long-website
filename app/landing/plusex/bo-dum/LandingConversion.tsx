"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, ChevronDown, MessageCircle, Send, Wrench } from "lucide-react";

type Attribution = {
  source: string;
  medium?: string;
  campaign?: string;
  content?: string;
  term?: string;
  sale?: string;
  product?: string;
  model?: string;
};

const landingKey = "plusex_bo_dum_dream_wave";
const sessionKey = "plusex-landing-session";
const visitorKey = "plusex-landing-visitor";
const attributionKey = "plusex-landing-attribution";

const createId = () => window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
const getId = (storage: Storage, key: string) => {
  let value = storage.getItem(key);
  if (!value) { value = createId(); storage.setItem(key, value); }
  return value;
};

function resolveAttribution(): Attribution {
  const params = new URLSearchParams(window.location.search);
  const supplied = params.get("utm_source") || params.get("source");
  let source = supplied || "direct";
  if (!supplied && document.referrer) {
    try { source = new URL(document.referrer).hostname.replace(/^www\./, "") || "referral"; } catch { source = "referral"; }
  }
  const current = {
    source,
    medium: params.get("utm_medium") || params.get("medium") || undefined,
    campaign: params.get("utm_campaign") || params.get("campaign") || undefined,
    content: params.get("utm_content") || params.get("content") || undefined,
    term: params.get("utm_term") || undefined,
    sale: params.get("sale") || undefined,
    product: params.get("product") || "plusex_brake",
    model: params.get("model") || "dream_wave",
  };
  const saved = sessionStorage.getItem(attributionKey);
  if (!supplied && saved) {
    try { return JSON.parse(saved); } catch {}
  }
  sessionStorage.setItem(attributionKey, JSON.stringify(current));
  return current;
}

const safeReferrer = () => {
  if (!document.referrer) return undefined;
  try {
    const value = new URL(document.referrer);
    return `${value.origin}${value.pathname}`;
  } catch {
    return undefined;
  }
};

const faqs = [
  ["Bố thắng PlusEx dùng cho xe nào?", "Mẫu BT-DW01 hiện được giới thiệu cho dòng Dream/Wave. Cần đối chiếu đúng đời xe trước khi lắp."],
  ["Tôi có thể lấy số lượng nhỏ để thử không?", "Có. Hãy để lại thông tin để Phúc Long tư vấn cấu hình gói test đang áp dụng."],
  ["Ai nên lắp sản phẩm?", "Sản phẩm nên được kiểm tra và lắp đặt bởi kỹ thuật viên hoặc thợ sửa xe có kinh nghiệm."],
  ["Nếu sản phẩm có vấn đề thì liên hệ ai?", "Liên hệ Phúc Long qua Zalo hoặc hotline. Chính sách xử lý cụ thể sẽ được tư vấn theo từng trường hợp."],
  ["Phúc Long có giao tỉnh không?", "Vui lòng gửi tỉnh/thành trong form để bộ phận phụ trách xác nhận tuyến giao phù hợp."],
];

export default function LandingConversion() {
  const attribution = useMemo<Attribution>(() => typeof window === "undefined" ? { source: "direct" } : resolveAttribution(), []);
  const sessionId = useMemo(() => typeof window === "undefined" ? "" : getId(sessionStorage, sessionKey), []);
  const visitorId = useMemo(() => typeof window === "undefined" ? "" : getId(localStorage, visitorKey), []);
  const [qrPrompt, setQrPrompt] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState({ name: "", phone: "", province: "", role: "CHU_TIEM" });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const offerRef = useRef<HTMLElement>(null);

  const track = (eventType: string, metadata?: Record<string, unknown>) => {
    if (!sessionId) return Promise.resolve();
    return fetch("/api/website-analytics/events", {
      method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
      body: JSON.stringify({ eventType, landingKey, pagePath: location.pathname, sessionId, visitorId, ...attribution, referrer: safeReferrer(), deviceType: innerWidth < 768 ? "mobile" : innerWidth < 1100 ? "tablet" : "desktop", metadata }),
    }).catch(() => undefined);
  };

  useEffect(() => {
    const loadKey = `plusex-page-view:${location.pathname}`;
    const lastPageView = Number(sessionStorage.getItem(loadKey) || 0);
    if (Date.now() - lastPageView > 3000) {
      sessionStorage.setItem(loadKey, String(Date.now()));
      track("page_view");
      if (attribution.source === "packaging" || attribution.medium === "qr") track("qr_visit");
    }
    if (attribution.source === "packaging" || attribution.medium === "qr") setQrPrompt(true);
    const video = document.querySelector<HTMLVideoElement>("[data-track-video]");
    const onVideoInteraction = () => track("video_play", { video: "hero", interaction: "pointer" });
    video?.addEventListener("pointerdown", onVideoInteraction, { once: true });
    const product = document.querySelector("[data-track-product]");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { track("product_detail_view"); observer.unobserve(entry.target); } }), { threshold: 0.35 });
    if (product) observer.observe(product);
    return () => { video?.removeEventListener("pointerdown", onVideoInteraction); observer.disconnect(); };
  }, []);

  useEffect(() => {
    const target = offerRef.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { track("offer_view"); observer.disconnect(); } }, { threshold: 0.45 });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const trackMarkedLink = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-track-event]");
      const eventType = target?.dataset.trackEvent;
      if (!eventType) return;
      track(eventType, { placement: target.dataset.trackPlacement || "unknown" });
    };
    document.addEventListener("click", trackMarkedLink);
    return () => document.removeEventListener("click", trackMarkedLink);
  }, []);

  const submit = async (event: FormEvent) => {
    event.preventDefault(); setSubmitting(true); setMessage("");
    try {
      const response = await fetch("/api/website-analytics/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, landingKey, sessionId, ...attribution }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Không thể gửi thông tin");
      await track("form_submit", { role: form.role, province: form.province });
      setMessage("Đã nhận thông tin. Phúc Long sẽ liên hệ tư vấn gói test cho bạn.");
      setForm({ name: "", phone: "", province: "", role: "CHU_TIEM" });
    } catch (error) { setMessage(error instanceof Error ? error.message : "Không thể gửi thông tin"); }
    finally { setSubmitting(false); }
  };

  const zaloUrl = "https://zalo.me/0939449861";
  return <>
    {qrPrompt && <div className="fixed inset-0 z-50 flex items-end bg-black/70 p-4 sm:items-center sm:justify-center"><div className="w-full max-w-md rounded-3xl bg-white p-6 text-slate-950 shadow-2xl"><p className="text-xs font-black uppercase tracking-[.2em] text-red-600">Chào anh đến với PlusEx</p><h2 className="mt-3 text-2xl font-black">Anh muốn xem nội dung nào trước?</h2><div className="mt-6 grid gap-3"><button onClick={() => { setQrPrompt(false); document.querySelector("#goi-test")?.scrollIntoView({ behavior: "smooth" }); }} className="rounded-xl bg-red-600 px-5 py-4 text-left font-black text-white">Tôi là thợ / Chủ tiệm</button><button onClick={() => { setQrPrompt(false); document.querySelector("#huong-dan")?.scrollIntoView({ behavior: "smooth" }); }} className="rounded-xl border border-zinc-300 px-5 py-4 text-left font-black">Tôi đang dùng / Tìm hiểu kỹ thuật</button></div></div></div>}

    <section ref={offerRef} id="goi-test" className="scroll-mt-20 bg-red-600 py-20 text-white sm:py-24"><div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_.8fr] lg:items-center lg:px-8"><div><p className="text-sm font-black uppercase tracking-[.25em] text-red-100">Offer dành cho tiệm</p><h2 className="mt-4 text-5xl font-black leading-tight sm:text-7xl">Lấy thử. Lắp thử. Tự đánh giá.</h2><p className="mt-5 max-w-2xl text-lg leading-8 text-red-50">Anh chưa cần đổi hết loại đang bán. Hãy để Phúc Long tư vấn một gói test phù hợp, hỗ trợ kỹ thuật và chính sách đang áp dụng.</p></div><form onSubmit={submit} className="rounded-3xl bg-white p-6 text-slate-950 shadow-2xl sm:p-8"><h3 className="text-2xl font-black">Nhận giá dành cho tiệm</h3><div className="mt-5 grid gap-3"><input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="rounded-xl border border-zinc-300 px-4 py-3" placeholder="Tên anh/chị hoặc tên tiệm"/><input required inputMode="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="rounded-xl border border-zinc-300 px-4 py-3" placeholder="Số điện thoại / Zalo"/><input required value={form.province} onChange={e => setForm({ ...form, province: e.target.value })} className="rounded-xl border border-zinc-300 px-4 py-3" placeholder="Tỉnh / Thành phố"/><select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} className="rounded-xl border border-zinc-300 bg-white px-4 py-3"><option value="CHU_TIEM">Chủ tiệm</option><option value="THO_SUA_XE">Thợ sửa xe</option><option value="CUA_HANG_PHU_TUNG">Cửa hàng phụ tùng</option></select></div>{message && <p className={`mt-4 rounded-xl p-3 text-sm font-bold ${message.startsWith("Đã") ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>{message}</p>}<button disabled={submitting} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-black px-5 py-4 font-black text-white disabled:opacity-60"><Send className="h-5 w-5"/>{submitting ? "Đang gửi..." : "Nhận giá gói test"}</button></form></div></section>

    <section id="faq" className="scroll-mt-20 bg-zinc-950 py-20 text-white"><div className="mx-auto max-w-5xl px-5"><div className="flex items-center gap-3 text-red-400"><Wrench className="h-6 w-6"/><p className="text-sm font-black uppercase tracking-[.22em]">Câu hỏi thường gặp</p></div><div className="mt-8 divide-y divide-zinc-800 border-y border-zinc-800">{faqs.map(([question, answer], index) => <div key={question}><button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-black">{question}<ChevronDown className={`h-5 w-5 shrink-0 transition ${openFaq === index ? "rotate-180 text-red-500" : ""}`}/></button>{openFaq === index && <p className="pb-6 leading-7 text-zinc-400">{answer}</p>}</div>)}</div></div></section>

    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-white/20 bg-black/95 p-2 shadow-2xl backdrop-blur md:hidden"><a href="#goi-test" className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-3 py-3 text-sm font-black text-white"><CheckCircle2 className="h-4 w-4"/>Nhận giá tiệm</a><a onClick={() => track("zalo_click", { placement: "sticky" })} href={zaloUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-3 py-3 text-sm font-black text-white"><MessageCircle className="h-4 w-4"/>Zalo Phúc Long</a></div>
  </>;
}
