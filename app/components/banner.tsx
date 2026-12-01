"use client";

import React, { useEffect, useState, useRef } from "react";

interface BannerProps {
  imageUrls: string[];
  overlayText?: string;
  interval?: number;
}
export const bannerImages = [
  "https://res.cloudinary.com/dkxb7klnn/image/upload/v1764319674/WWW.PHUTUNGDAUNHOT.COM_8_rg0ifr.png",
  "https://res.cloudinary.com/dkxb7klnn/image/upload/v1764320763/WWW.PHUTUNGDAUNHOT.COM_10_prmugy.png",
  "https://res.cloudinary.com/drqacgi7a/image/upload/v1763112438/banner2_enryjr.png",
  "https://res.cloudinary.com/dkxb7klnn/image/upload/v1764320232/WWW.PHUTUNGDAUNHOT.COM_9_wg8kxk.png",
  "https://res.cloudinary.com/dkxb7klnn/image/upload/v1763647189/banner3_au7lgl.png",
];

const Banner: React.FC<BannerProps> = ({ interval = 5000 }) => {
  const imageUrls = bannerImages;
  const [darkMode, setDarkMode] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const slideRef = useRef<HTMLDivElement>(null);

  // Theme dark/light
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

  // Auto slide
  useEffect(() => {
    if (imageUrls.length <= 1) return;
    const timer = setInterval(() => {
      goToNext();
    }, interval);
    return () => clearInterval(timer);
  }, [currentIndex, imageUrls, interval]);

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? imageUrls.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % imageUrls.length);
  };

  // Drag/Swipe handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const diff = e.clientX - startX;
    setTranslateX(diff);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    if (translateX > 100) {
      goToPrev();
    } else if (translateX < -100) {
      goToNext();
    }
    setIsDragging(false);
    setTranslateX(0);
  };

  // Touch (mobile)
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const diff = e.touches[0].clientX - startX;
    setTranslateX(diff);
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    if (translateX > 100) {
      goToPrev();
    } else if (translateX < -100) {
      goToNext();
    }
    setIsDragging(false);
    setTranslateX(0);
  };

  const containerBg = darkMode ? "bg-black" : "bg-white";

  return (
    <div
      className={`${containerBg} w-full relative aspect-[16/6.5] md:aspect-[21/7] overflow-hidden`}
    >
      <div
        ref={slideRef}
        className="flex transition-transform duration-500 ease-in-out"
        style={{
          transform: `translateX(calc(${
            -currentIndex * 100
          }% + ${translateX}px))`,
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {imageUrls?.map((url, idx) => (
          <div key={idx} className="w-full flex-shrink-0">
            <img
              src={url}
              alt={`Banner ${idx + 1}`}
              className="w-full h-full object-fill"
            />
          </div>
        ))}
      </div>

      {/* Navigation dots (bên trong ảnh) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-20 pointer-events-auto">
        {imageUrls?.map((_, idx) => (
          <button
            key={idx}
            type="button"
            className="site-slide-dot"
            aria-label={`Xem banner ${idx + 1}`}
            aria-pressed={idx === currentIndex}
            onClick={() => setCurrentIndex(idx)}
          />
        ))}
      </div>
    </div>
  );
};

export default Banner;
