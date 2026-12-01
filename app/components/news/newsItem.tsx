"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { slugify } from "@/app/lib/slugify";

type Props = {
  title: string;
  desc: string;
  date: string;
  img: string;
};

export default function NewsItem({ title, desc, date, img }: Props) {
  const pathname = usePathname();
  const currentSlug = pathname.split("/")[2] || "";


  return (
    <Link
      href={`/news/${slugify(title)}`}
      className="site-article-card"
    >
      {/* Thumbnail */}
      <div className="site-article-thumb">
        <img src={img} alt={title} />
      </div>

      {/* Content */}
      <div className="flex flex-col justify-between">
        <h3 className="text-base font-semibold mb-1">{title}</h3>
        <span className="text-xs text-gray-400 mt-1">{date}</span>
        <p className="text-sm text-gray-500 line-clamp-2">{desc}</p>
      </div>
    </Link>
    // <div className="flex gap-4 border-b border-white/10 pb-4">

    // </div>
  );
}
