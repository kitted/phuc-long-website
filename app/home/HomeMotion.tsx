"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { HOME_CYCLE_MS } from "./timing";

export default function HomeMotion({ children }: { children: ReactNode }) {
	const root = useRef<HTMLDivElement>(null);
	useEffect(() => {
		if (!root.current || !("IntersectionObserver" in window)) return;
		const observer = new IntersectionObserver(entries => {
			for (const entry of entries) {
				entry.target.toggleAttribute("data-in-view", entry.isIntersecting);
			}
		});
		root.current.querySelectorAll("[data-home-scene]").forEach(el => observer.observe(el));
		return () => observer.disconnect();
	}, []);
	return <div className="home-motion" ref={root} style={{ "--home-cycle": HOME_CYCLE_MS + "ms" } as CSSProperties}>
		{children}
	</div>;
}
