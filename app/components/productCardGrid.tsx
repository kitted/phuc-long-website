"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/app/context/cartContext";
import { isMongoObjectId } from "@/app/lib/commerce";

export default function ProductCardGrid({ products }: any) {
  const [darkMode, setDarkMode] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    setDarkMode(storedTheme === "dark");

    const handleThemeChange = () => {
      const newTheme = localStorage.getItem("theme");
      setDarkMode(newTheme === "dark");
    };

    window.addEventListener("themeChange", handleThemeChange);
    return () => window.removeEventListener("themeChange", handleThemeChange);
  }, []);

  const containerBg = darkMode ? "bg-black" : "bg-white";
  const cardBg = darkMode ? "bg-white/10" : "bg-white/20";
  const textColor = darkMode ? "text-white" : "text-black";

  return (
    <div
      className={`${containerBg} grid [grid-template-columns:repeat(auto-fill,minmax(250px,1fr))] gap-5 px-4 sm:px-[2%]`}
    >
      {products?.map((product: any, idx: number) => (
        <div
          key={product.id || idx}
          className={`${cardBg} ${textColor} min-w-0 rounded-2xl overflow-hidden shadow-lg flex flex-col w-full`}
        >
          <Link className="flex min-h-0 flex-1 flex-col" href={`/product/${product.url}` || product.url || "/product/abc"}>
            {/* Image giữ tỉ lệ */}
            <div className="relative w-full aspect-[3.8/3] overflow-hidden rounded-t-2xl group">
              <img
                src={product.image}
                alt={product.title}
                loading="lazy"
                className="w-full h-auto sm:h-full object-contain sm:object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className={`flex flex-1 flex-col p-4 ${cardBg}`}>
              <h3 className="font-semibold text-lg line-clamp-3 min-h-[3.5rem]">
                {product.title}
              </h3>
              <p className={`text-sm ${textColor} mt-2 flex-1 line-clamp-3`}>
                {product.shortDescription}
              </p>
              <span className={`mt-3 inline-block text-sm font-medium ${textColor} hover:underline`}>
                Xem chi tiết sản phẩm &gt;
              </span>
            </div>
          </Link>
          <button
            onClick={() => addItem(product)}
            disabled={!isMongoObjectId(String(product.id || ""))}
            title={!isMongoObjectId(String(product.id || "")) ? "Sản phẩm chưa được đồng bộ với hệ thống đặt hàng" : undefined}
            className="mx-4 mb-4 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            <ShoppingCart className="h-4 w-4" />
            Thêm vào giỏ
          </button>
        </div>
      ))}
    </div>
  );
}
