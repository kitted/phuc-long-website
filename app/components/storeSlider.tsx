"use client";

import React, { useState, useEffect, useRef } from "react";

const items = [
  { id: 1, image: "/store/1.png", title: "ĐC: ABC/123/456" },
  // { id: 2, image: "/store/store1.png", title: "ĐC: ABC/123/456" },
  { id: 3, image: "/store/2.png", title: "ĐC: ABC/123/456" },
  { id: 4, image: "/store/3.png", title: "ĐC: ABC/123/456" },
  { id: 5, image: "/store/4.png", title: "ĐC: ABC/123/456" },
  { id: 6, image: "/store/5.png", title: "ĐC: ABC/123/456" },
  {
    id: 7,
    image:
      "https://res.cloudinary.com/dkxb7klnn/image/upload/v1766311863/z7171592044751_77e0c2a17f2a22974a8085080f4801ad_uvmqiv.jpg",
    title: "ĐC: ABC/123/456",
  },
  {
    id: 8,
    image:
      "https://res.cloudinary.com/dkxb7klnn/image/upload/v1766311877/z7311868087332_fcb1bb04292e83516ccdd484cd0718ba_ycyv5y.jpg",
    title: "ĐC: ABC/123/456",
  },
  {
    id: 9,
    image:
      "https://res.cloudinary.com/dkxb7klnn/image/upload/v1766311878/z7304167677754_ce90af5cef9cfe20214f4586c6c605bf_hd4fc2.jpg",
    title: "ĐC: ABC/123/456",
  },
  {
    id: 10,
    image:
      "https://res.cloudinary.com/dkxb7klnn/image/upload/v1766311878/z7267792322408_04276dd02ddc15fdbcb4c8b3a1f8ec84_vjrxp3.jpg",
    title: "ĐC: ABC/123/456",
  },
  {
    id: 11,
    image:
      "https://res.cloudinary.com/dkxb7klnn/image/upload/v1766311880/z7267789874402_a926dcbc8ae1de8c7561932ebf810957_gb31fz.jpg",
    title: "ĐC: ABC/123/456",
  },
  // { id: 7, image: "/store/store.png", title: "ĐC: ABC/123/456" },
];

const ITEM_WIDTH = 220;

const StoreSlider = () => {
  const [index, setIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState(0);
  const [inView, setInView] = useState(false);
  const [motionReduced, setMotionReduced] = useState(false);
  const startX = useRef(0);
  const dragOffset = useRef(0);
  const wasDragged = useRef(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [darkMode, setDarkMode] = useState(false);
  const moveToIndex = (newIndex: number) => {
    setIndex((newIndex + items.length) % items.length);
  };

  useEffect(() => {
    if (inView && !dragging && !motionReduced) {
      const timeout = setTimeout(() => moveToIndex(index + 1), 4000);
      return () => clearTimeout(timeout);
    }
  }, [index, dragging, inView, motionReduced]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMotionReduced(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
      : null;
    if (sliderRef.current) observer?.observe(sliderRef.current);
    if (!observer) setInView(true);
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);

  const handleDragStart = (x: number) => {
    setDragging(true);
    startX.current = x;
    dragOffset.current = 0;
    wasDragged.current = false;
    setOffset(0);
  };

  const handleDragMove = (x: number) => {
    if (!dragging) return;
    dragOffset.current = x - startX.current;
    setOffset(dragOffset.current);
  };

  const handleDragEnd = () => {
    if (!dragging) return;
    setDragging(false);
    wasDragged.current = Math.abs(dragOffset.current) > 8;

    if (dragOffset.current > ITEM_WIDTH / 2) {
      moveToIndex(index - 1);
    } else if (dragOffset.current < -ITEM_WIDTH / 2) {
      moveToIndex(index + 1);
    }

    dragOffset.current = 0;
    setOffset(0);
  };

  const handleMouseDown = (e: React.MouseEvent) => handleDragStart(e.clientX);
  const handleTouchStart = (e: React.TouchEvent) =>
    handleDragStart(e.touches[0].clientX);
  const handleTouchMove = (e: React.TouchEvent) =>
    handleDragMove(e.touches[0].clientX);
  const handleTouchEnd = () => handleDragEnd();
  const handleTouchCancel = () => {
    dragOffset.current = 0;
    setOffset(0);
    setDragging(false);
  };

  useEffect(() => {
    const handleMouseMoveWindow = (e: MouseEvent) => handleDragMove(e.clientX);
    const handleMouseUpWindow = () => handleDragEnd();

    window.addEventListener("mousemove", handleMouseMoveWindow);
    window.addEventListener("mouseup", handleMouseUpWindow);
    return () => {
      window.removeEventListener("mousemove", handleMouseMoveWindow);
      window.removeEventListener("mouseup", handleMouseUpWindow);
    };
  }, [dragging]);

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
  const textColor = darkMode ? "text-white" : "text-black";

  return (
    <div
      className={`${containerBg} relative w-full flex justify-center items-center overflow-hidden`}
    >
      <div
        ref={sliderRef}
        className={`relative flex touch-pan-y items-center justify-center w-[90%] h-[500px] cursor-grab ${
          dragging ? "cursor-grabbing" : ""
        }`}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchCancel}
      >
        {items?.map((item, i) => {
          let position = (i - index + items.length) % items.length;
          if (position > items.length / 2) position -= items.length;

          const distance = Math.abs(position);
          const translateX = position * ITEM_WIDTH + offset;
          const scale = 1 - distance * 0.1;
          // const opacity = 1 - distance * 0.2;
          const zIndex = 10 - distance;

          return (
            <div
              key={item.id}
              className="home-store-card absolute rounded-2xl overflow-hidden bg-black cursor-pointer"
              data-dragging={dragging}
              style={{
                transform: `translateX(${translateX}px) scale(${scale})`,
                // opacity,
                zIndex,
                width: 300,
                height: 400,
              }}
              onClick={() => {
                if (!wasDragged.current) moveToIndex(i);
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                draggable={false}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              {/* <div className="absolute bottom-0 left-0 w-full bg-black text-white text-center p-3 text-sm">
                {item.title}
              </div> */}
            </div>
          );
        })}
      </div>

      <button
        type="button"
        aria-label="Ảnh cửa hàng trước"
        onClick={() => moveToIndex(index - 1)}
        className={`absolute left-6 top-1/2 -translate-y-1/2 hover:bg-black/10 ${textColor} p-3 rounded-full`}
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Ảnh cửa hàng tiếp theo"
        onClick={() => moveToIndex(index + 1)}
        className={`absolute right-6 top-1/2 -translate-y-1/2 hover:bg-black/10 ${textColor} p-3 rounded-full`}
      >
        ›
      </button>
    </div>
  );
};

export default StoreSlider;
