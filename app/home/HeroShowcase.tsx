"use client";

import Link from "next/link";
import { RotationControls, useRotation } from "./Rotation";

const collections = [
  { category: "dau-nhon", tag: "PLUSEX", line: "LUBRICANTS", mark: "4T",
    kicker: "BỘ SƯU TẬP DẦU NHỚT", title: "PlusEx 4T", specs: "15W-40 · 10W-40 · 20W-50",
    images: [["/plusex-15w40.webp", "PlusEx 15W-40"], ["/plusex-scooter-hero.webp", "PlusEx Scooter 10W-40"], ["/plusex-20w50.webp", "PlusEx 20W-50"]] },
  { category: "nhong-xich", tag: "PHÚC LONG", line: "TRUYỀN ĐỘNG", mark: "NSD",
    kicker: "BỘ SƯU TẬP TRUYỀN ĐỘNG", title: "Nhông sên dĩa", specs: "ABS · THAIKYM · TAIHAMA",
    images: [["/hero-chain-abs.webp", "Nhông sên dĩa ABS"], ["/hero-chain-thaikym.webp", "Nhông sên dĩa THAIKYM"], ["/hero-taihama-nizsyq-tight.webp", "Nhông sên dĩa TAIHAMA"]] },
  { category: "bo-thang", tag: "PHÚC LONG", line: "HỆ THỐNG PHANH", mark: "BT",
    kicker: "BỘ SƯU TẬP BỐ THẮNG", title: "Bố đùm & bố đĩa", specs: "PlusEx · Macan iNC",
    images: [["/hero-plusex-qmhvfc-aligned.webp", "Bố thắng đùm PlusEx"], ["/hero-macan-j6glmg-aligned.webp", "Bố thắng đĩa Macan iNC"]] },
] as const;

export default function HeroShowcase({ categories }: {categories: string[]}) {
  const rotation = useRotation(collections.length);
  return <div ref={rotation.ref} className="home-showcase" role="region" aria-label="Bộ sưu tập sản phẩm Phúc Long">
    <div data-slides className="home-showcase-stack">
      {collections.map((c, i) => <Link key={c.category} className="shop-hero-plate"
        data-active={rotation.index === i} aria-hidden={rotation.index !== i}
        tabIndex={rotation.index === i ? 0 : -1} aria-label={`Khám phá ${c.title}: ${c.specs}`}
        href={categories.includes(c.category) ? "/product/" + c.category : "/product"}>
        <span className="plate-top">{c.tag} <i>/</i> {c.line}</span>
        <span aria-hidden="true" className="plate-watermark">{c.mark}</span>
        <span className={i === 0 ? "home-oil-trio" : "home-parts-set"}>
          {c.images.map(([src, alt], pos) => <img key={src} src={src} alt={alt}
            fetchPriority={i === 0 && pos === 1 ? "high" : undefined} decoding="async"/>)}
        </span>
        <span className="plate-base"><span><small>{c.kicker}</small><strong>{c.title}</strong></span><b>{c.specs}</b></span>
      </Link>)}
    </div>
    <RotationControls label="Bộ sưu tập" count={collections.length} rotation={rotation}/>
  </div>;
}
