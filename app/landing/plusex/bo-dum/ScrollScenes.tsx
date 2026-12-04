"use client";

import { useEffect, useRef, type ReactNode } from "react";
import "./scroll-scenes.css";

export default function ScrollScenes({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const blocks = Array.from(element.querySelectorAll("[data-reveal]"));
    const reveal = (node: Element) => {
      node.setAttribute("data-entered", "");
      observer.unobserve(node);
    };
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) reveal(entry.target);
      }
    }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
    const observe = () => {
      observer.disconnect();
      for (const block of blocks) {
        block.removeAttribute("data-reveal-ready");
        if (motion.matches || block.hasAttribute("data-entered")) continue;
        // Don't dim content already on screen, including restored scroll positions.
        if (block.getBoundingClientRect().top < window.innerHeight) {
          block.setAttribute("data-entered", "");
        } else {
          block.setAttribute("data-reveal-ready", "");
          observer.observe(block);
        }
      }
    };
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      const block = event.target.closest("[data-reveal-ready]");
      if (block && element.contains(block)) reveal(block);
    };
    observe();
    element.addEventListener("focusin", onFocus);
    motion.addEventListener("change", observe);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", observe);
      element.removeEventListener("focusin", onFocus);
      for (const block of blocks) block.removeAttribute("data-reveal-ready");
    };
  }, []);
  return <main ref={root} className="plusex-drum min-h-screen overflow-hidden bg-black text-white">{children}</main>;
}
