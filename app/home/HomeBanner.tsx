"use client";

import { useRef, useState, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { bannerImages } from "../components/banner";
import { photo } from "../shop/model";
import { useRotation } from "./Rotation";

export default function HomeBanner() {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const gesture = useRef<{ id: number; x: number; y: number } | null>(null);
  const count = bannerImages.length;

  const { ref: regionRef, index, playing, seek, toggle, step } = useRotation(count, hovered || focused);

  function startSwipe(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function endSwipe(event: PointerEvent<HTMLDivElement>) {
    if (gesture.current?.id !== event.pointerId) return;
    const dx = event.clientX - gesture.current.x;
    const dy = event.clientY - gesture.current.y;
    gesture.current = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) step(dx > 0 ? -1 : 1);
  }

  return (
    <div
      ref={regionRef}
      className="home-banner"
      role="region"
      aria-label="Banner Phúc Long"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        step(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <div className="home-banner-stage" onPointerDown={startSwipe} onPointerUp={endSwipe} onPointerCancel={() => { gesture.current = null; }}>
        {bannerImages.map((src, position) => (
          <div key={src} className="home-banner-slide" data-active={position === index} aria-hidden={position !== index}>
            <img src={photo(src,1100)} alt={`Ấn phẩm sản phẩm Phúc Long · ${position + 1}`} draggable={false} decoding={position === 0 ? "auto" : "async"} />
          </div>
        ))}
      </div>
      <div className="home-banner-controls">
        <div className="home-banner-dots" aria-label="Chọn banner">
          {bannerImages.map((src, position) => (
            <button key={src} type="button" className="home-banner-dot" aria-label={`Xem banner ${position + 1}`} aria-pressed={position === index} onClick={() => seek(position)} />
          ))}
        </div>
        <div className="home-banner-buttons">
          <button type="button" className="site-icon-button" aria-label="Banner trước" onClick={() => step(-1)}><ChevronLeft size={18} /></button>
          <button type="button" className="site-icon-button" aria-label={playing ? "Tạm dừng tự chuyển banner" : "Phát tự động banner"} onClick={toggle}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>
          <button type="button" className="site-icon-button" aria-label="Banner tiếp theo" onClick={() => step(1)}><ChevronRight size={18} /></button>
        </div>
      </div>
    </div>
  );
}
