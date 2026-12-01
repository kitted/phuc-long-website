"use client";

import Link from "next/link";
import React from "react";

export default function ProductCardGrid({ products }: any) {

  return (
    <div
      className="site-product-grid"
    >
      {products?.map((product: any, idx: any) => (
        <div
          key={idx}
          className="site-product-card"
        >
          <Link
            href={`/product/${product.url}`}
            className="site-product-link"
          >
            {/* Image */}
            <div className="relative w-full h-auto overflow-hidden rounded-t-2xl">
              <img
                src={product.image}
                alt={product.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="site-product-copy">
              <h3 className="font-semibold text-lg">{product.title}</h3>
              <p className="text-sm mt-2 flex-1">
                {product.description}
              </p>
              <span className="site-product-cta">
                {`Xem các sản phẩm ${product.name || "Product"} `} &gt;
              </span>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}
