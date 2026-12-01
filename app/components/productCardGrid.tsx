"use client";

import Link from "next/link";
import React from "react";

export default function ProductCardGrid({ products }: any) {

  return (
    <div
      className="site-product-grid site-product-grid-compact"
    >
      {products?.map((product: any, idx: number) => (
        <div
          key={idx}
          className="site-product-card"
        >
          <Link
            href={`/product/${product.url}`}
            className="site-product-link"
          >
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
            <div className="site-product-copy">
              <h3 className="font-semibold text-lg line-clamp-3 min-h-[3.5rem]">
                {product.title}
              </h3>
              <p className="text-sm mt-2 flex-1 line-clamp-3">
                {product.shortDescription}
              </p>
              <span className="site-product-cta">
                Xem chi tiết sản phẩm &gt;
              </span>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}
