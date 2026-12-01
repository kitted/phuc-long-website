"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Facebook, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  if (!pathname.startsWith("/landing/")) return <footer className="shop-footer"><div className="shop-width shop-footer-grid">
    <div><strong>PlusEx Phúc Long</strong><p>Nhà phân phối phụ tùng và dầu nhớt.<br/>B1/19 Lê Hồng Phong, Bình Thủy, Cần Thơ.</p><a href="mailto:phuclonglink@gmail.com">phuclonglink@gmail.com</a></div>
    <div><h2>Cửa hàng</h2><Link href="/product">Danh mục sản phẩm</Link><Link href="/cart">Giỏ hàng &amp; đơn hàng</Link><Link href="/help">Hướng dẫn mua hàng</Link><Link href="/payment">Hướng dẫn thanh toán</Link></div>
    <div><h2>Phúc Long</h2><Link href="/about">Về công ty</Link><Link href="/technique">Tài liệu kỹ thuật</Link><Link href="/recruitment">Tuyển dụng</Link><Link href="/policy">Chính sách</Link></div>
    <div><h2>Liên hệ tư vấn</h2><a href="tel:0939449861">0939 449 861</a><a href="https://zalo.me/0939449861">Nhắn Zalo</a><a href="https://www.facebook.com/daunhotphutungPHUCLONG">Facebook Phúc Long</a><Link href="/contact">Địa chỉ &amp; liên hệ</Link></div>
  </div></footer>;
  if (!visible) return null;

  return (
    <footer className={`bg-white border-t border-gray-200 text-gray-700 text-sm ${pathname.startsWith("/landing/") ? "" : "main-site-footer"}`}>
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Cột trái: Logo */}
        <div className="flex justify-center md:justify-start">
          <img
            src="https://res.cloudinary.com/dkxb7klnn/image/upload/v1764693713/PLUS_1_lpcvtz.png"
            alt="Phuc Long Logo"
            className="  w-full h-auto"
          />
        </div>

        {/* Cột phải: Tất cả phần còn lại */}
        <div className="flex flex-col justify-between h-full w-full text-center md:text-center">
          {/* Links (căn giữa theo chiều dọc) */}
          <div className="flex flex-1 items-center justify-center">
            <div className="grid grid-cols-2 gap-[2rem] sm:gap-[5rem] md:gap-[200px] text-left">
              <div className="leading-[30px]">
                <h3 className="text-[#191919A3] text-[12px] mb-3">
                  Hỗ Trợ Khách Hàng
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li>
                    <Link href="/help" className="hover:underline">
                      Hướng dẫn mua hàng
                    </Link>
                  </li>
                  <li>
                    <Link href="/payment" className="hover:underline">
                      Hướng dẫn thanh toán
                    </Link>
                  </li>
                  <li>
                    <Link href="/policy" className="hover:underline">
                      Chính sách công ty
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="leading-[30px]">
                <h3 className="text-[#191919A3] text-[12px] mb-3">
                  Giới Thiệu
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li>
                    <Link href="/about" className="hover:underline">
                      Về công ty
                    </Link>
                  </li>
                  <li>
                    <Link href="/recruitment" className="hover:underline">
                      Tuyển dụng
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="hover:underline">
                      Góp ý - phản hồi
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="hover:underline">
                      Thông tin liên lạc
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Social icons */}
          <div className="flex justify-center gap-3 mt-6 border-t border-gray-200 pt-5">
            <a
              href="https://www.facebook.com/daunhotphutungPHUCLONG"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-black text-white"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-black text-white"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-black text-white"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>

          {/* Company info */}
          <div className="space-y-1 text-gray-600 text-sm mt-4">
            <p>Địa chỉ: B1/19 Lê Hồng Phong, Bình Thủy, TP.CT</p>
            <p>Hotline: 0939 449 861 hoặc 0939 869 861</p>
            <p>Email: phuclonglink@gmail.com</p>
            <p>MST: *****</p>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-200 pt-4 text-gray-500 text-sm w-full text-center md:text-center mt-4">
            © 2025 PhucLong All rights reserved
          </div>
        </div>
      </div>
    </footer>
  );
}
