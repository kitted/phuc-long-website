"use client";

import { useRef, useState } from "react";
import { useRotation, RotationControls } from "../home/Rotation";

export const itemsSlide = [
  { image: "/slide/slide1.png", title: "Max Plus" },
  { image: "/slide/slide2.png", title: "Plus EX" },
  { image: "/slide/slide3.png", title: "Max Veloz" },
  { image: "/slide/slide4.png", title: "YMR" },
  { image: "/slide/slide5.png", title: "Và Nhiều Sản Phẩm Khác..." },
  { image: "/slide/slide1.png", title: "Max Plus" },
  { image: "/slide/slide2.png", title: "Plus EX" },
  { image: "/slide/slide3.png", title: "Max Veloz" },
  { image: "/slide/slide4.png", title: "YMR" },
  { image: "/slide/slide5.png", title: "Và Nhiều Sản Phẩm Khác..." },
  { image: "/slide/slide1.png", title: "Max Plus" },
  { image: "/slide/slide2.png", title: "Plus EX" },
  { image: "/slide/slide3.png", title: "Max Veloz" },
  { image: "/slide/slide4.png", title: "YMR" },
  { image: "/slide/slide5.png", title: "Và Nhiều Sản Phẩm Khác..." },
  { image: "/slide/slide1.png", title: "Max Plus" },
  { image: "/slide/slide2.png", title: "Plus EX" },
  { image: "/slide/slide3.png", title: "Max Veloz" },
  { image: "/slide/slide4.png", title: "YMR" },
  { image: "/slide/slide5.png", title: "Và Nhiều Sản Phẩm Khác..." },
];

const brands = itemsSlide.filter((item, i) => itemsSlide.findIndex(x => x.image === item.image) === i);

export default function HorizontalSlider() {
  const start = useRef<{ x: number; y: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const rotation = useRotation(brands.length, dragging);
  return <div ref={rotation.ref} className="home-brands" role="region" aria-label="Thương hiệu phân phối">
    <div className="home-brand-window"
      onPointerDown={e => {
        if (!e.isPrimary || e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        start.current = { x: e.clientX, y: e.clientY }; setDragging(true);
      }}
      onPointerUp={e => {
        if (start.current) {
          const dx = e.clientX - start.current.x;
          if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(e.clientY - start.current.y)) rotation.step(dx > 0 ? -1 : 1);
        }
        start.current = null; setDragging(false);
      }}
      onPointerCancel={() => { start.current = null; setDragging(false); }}>
      <div className="home-brand-row" key={rotation.index}>
        {[0, 1, 2].map(offset => {
          const brand = brands[(rotation.index + offset) % brands.length];
          return <figure key={brand.image}><img src={brand.image} alt="" draggable={false} width={120} height={96} loading="lazy" /><figcaption>{brand.title}</figcaption></figure>;
        })}
      </div>
    </div>
    <RotationControls label="Thương hiệu" count={brands.length} rotation={rotation}/>
  </div>;
}
