"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { HOME_CYCLE_MS } from "./timing";

export function useRotation(count: number, suspended = false) {
	const ref = useRef<HTMLDivElement>(null);
	const [index, setIndex] = useState(0);
	const [playing, setPlaying] = useState(true);
	const [visible, setVisible] = useState(false);
	useEffect(() => {
		const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
		const sync = () => setPlaying(!motion.matches);
		sync();
		motion.addEventListener("change", sync);
		const observer = "IntersectionObserver" in window
			? new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
			: null;
		if (ref.current) observer?.observe(ref.current);
		if (!observer) setVisible(true);
		return () => { observer?.disconnect(); motion.removeEventListener("change", sync); };
	}, []);
	useEffect(() => {
		if (count < 2 || !visible || !playing || suspended) return;
		const timer = window.setInterval(() => {
			if (!document.hidden && !ref.current?.querySelector("[data-slides] :focus"))
				setIndex(i => (i + 1) % count);
		}, HOME_CYCLE_MS);
		return () => window.clearInterval(timer);
	}, [count, index, playing, visible, suspended]);
	return { ref, index: count ? index % count : 0, playing, toggle: () => setPlaying(v => !v),
		seek: setIndex, step: (delta: number) => setIndex(i => (i + delta + count) % count) };
}

export function RotationControls({ rotation, count, label }: {
	rotation: ReturnType<typeof useRotation>; count: number; label: string;
}) {
	if (count < 2) return null;
	return <div className="home-rotation-controls" role="group" aria-label={label}>
		<span>{rotation.index + 1} / {count}</span>
		<button type="button" onClick={() => rotation.step(-1)} aria-label={label + ": nhóm trước"}><ChevronLeft size={17}/></button>
		<button type="button" onClick={rotation.toggle} aria-label={label + (rotation.playing ? ": tạm dừng" : ": tự chuyển")}>{rotation.playing ? <Pause size={16}/> : <Play size={16}/>}</button>
		<button type="button" onClick={() => rotation.step(1)} aria-label={label + ": nhóm sau"}><ChevronRight size={17}/></button>
	</div>;
}
