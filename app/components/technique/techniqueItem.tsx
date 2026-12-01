import React from "react";
import Link from "next/link";
import { slugify } from "@/app/lib/slugify";

type Props = {
  title: string;
  desc?: string;
  date: string;
  img: string;
};

export default function TechniqueItem({ title, desc, date, img }: Props) {
  return (
    <Link
      href={`/technique/${slugify(title)}`}
      className="site-article-card group"
    >
      <div className="site-article-thumb">
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-semibold leading-tight line-clamp-2 group-hover:underline mb-1">
          {title}
        </h3>
        {desc && <p className="text-sm opacity-80 line-clamp-2 mb-2">{desc}</p>}
        <span className="text-xs opacity-60">{date}</span>
      </div>
    </Link>
  );
}
