"use client";

import Link from "next/link";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { MouseEvent, useEffect, useState } from "react";

const navItems = [
  { label: "Vấn đề", href: "#van-de" },
  { label: "Sản phẩm", href: "#thong-tin-san-pham" },
  { label: "Hình ảnh", href: "#hinh-anh" },
  { label: "Hướng dẫn", href: "#huong-dan" },
  { label: "Gói test", href: "#goi-test" },
  { label: "FAQ", href: "#faq" },
  { label: "Liên hệ", href: "#lien-he" },
];

export default function LandingHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const navigate = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelector(href)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    window.history.replaceState(null, "", href);
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/15 bg-black/90 text-white shadow-[0_10px_35px_rgba(0,0,0,.28)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-5 lg:px-8 xl:h-20">
        <Link href="/home" aria-label="Về trang chủ Phúc Long" className="shrink-0 text-2xl font-black italic tracking-tight">
          PLUS<span className="text-red-500">EX</span>
        </Link>

        <nav aria-label="Điều hướng landing page" className="ml-auto hidden items-center gap-1 xl:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={(event) => navigate(event, item.href)} className="rounded-lg px-3 py-2 text-sm font-bold text-zinc-300 transition hover:bg-white/10 hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 xl:ml-3">
          <a data-track-event="zalo_click" data-track-placement="header" href="https://zalo.me/0939449861" target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-black transition hover:border-red-500 hover:bg-white/10 sm:inline-flex">
            <MessageCircle className="h-4 w-4" /> Zalo
          </a>
          <a data-track-event="call_click" data-track-placement="header" href="tel:0939449861" className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-sm font-black text-white transition hover:bg-red-500">
            <Phone className="h-4 w-4" /><span className="hidden sm:inline">0939 449 861</span><span className="sm:hidden">Gọi</span>
          </a>
          <button type="button" aria-label={open ? "Đóng menu" : "Mở menu"} aria-expanded={open} aria-controls="landing-mobile-navigation" onClick={() => setOpen((value) => !value)} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-red-500 hover:bg-white/10 xl:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="landing-mobile-navigation" aria-label="Điều hướng trên điện thoại" className="border-t border-white/10 bg-zinc-950 px-5 pb-5 pt-3 shadow-2xl xl:hidden">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={(event) => navigate(event, item.href)} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-black text-zinc-100 transition hover:border-red-500 hover:bg-red-600">
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
