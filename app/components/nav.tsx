"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon, Phone, Search, User } from "lucide-react";
import { CartLink } from "../shop/cart";
import { usePathname } from "next/navigation";
import { navigation } from "@/app/constant/navigation";

export const Navigation: React.FC = () => {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const isOpen = menuPath === pathname;

  useEffect(() => {
    setDarkMode(localStorage.getItem("theme") === "dark");
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuPath(null);
    };
    const closeOnOutsidePress = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setMenuPath(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("pointerdown", closeOnOutsidePress);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("pointerdown", closeOnOutsidePress);
    };
  }, []);

  function toggleTheme() {
    localStorage.setItem("theme", darkMode ? "light" : "dark");
    setDarkMode(!darkMode);
    window.dispatchEvent(new Event("themeChange"));
  }

  return (
    <header ref={headerRef} className="site-header">
      <a className="shop-skip" href="#site-content">Đến nội dung chính</a>
      <div className="site-header-inner">
        <Link href="/home" className="site-brand" aria-label="Trang chủ Phúc Long" onClick={() => setMenuPath(null)}>
          <img src="/favicon.png" alt="" width={38} height={38} />
          <span>PHÚC LONG<small>PHỤ TÙNG &amp; DẦU NHỚT</small></span>
        </Link>
        <form className="shop-search" action="/product" role="search"><Search size={19}/><input aria-label="Tìm phụ tùng, dầu nhớt" name="q" type="search" placeholder="Tìm dầu nhớt, phụ tùng, mã sản phẩm…" maxLength={100}/><button>Tìm kiếm</button></form>
        <div className="site-header-actions">
          <CartLink />
          <Link href="/account" className="site-icon-button" aria-label="Thông tin khách hàng" title="Thông tin khách hàng"><User size={19}/></Link>
          <button type="button" className="site-icon-button" onClick={toggleTheme} aria-label={darkMode ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"}>
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button type="button" className="site-icon-button site-menu-toggle" aria-controls="site-navigation" aria-expanded={isOpen} aria-label={isOpen ? "Đóng menu" : "Mở menu"} onClick={() => setMenuPath(isOpen ? null : pathname)}>
            {isOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      <div className="shop-nav-band"><div className="shop-width">
        <nav id="site-navigation" aria-label="Điều hướng chính" className={isOpen ? "site-nav is-open" : "site-nav"}>
          {navigation.map(({ name, href }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return <Link key={href} href={href} aria-current={active ? "page" : undefined} onClick={() => setMenuPath(null)}>{name}</Link>;
          })}
        </nav>
        <a className="shop-hotline" href="tel:0939449861"><Phone size={14}/> 0939 449 861</a>
      </div></div>
    </header>
  );
};
