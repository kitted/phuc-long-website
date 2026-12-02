"use client";
import dynamic from "next/dynamic";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
const Banner = dynamic(() => import("./HomeBanner"));
const Partners = dynamic(() => import("../components/horizontalSlider"));
const Gallery = dynamic(() => import("./CommunityGallery"));
const Contact = dynamic(() => import("../components/contactForm"));
function Panel({ title, children }: { title: string; children: ReactNode }) {
	const [open, setOpen] = useState(false);
	const [visited, setVisited] = useState(false);
	const header = useRef<HTMLButtonElement>(null);
	const body = useRef<HTMLDivElement>(null);
	const id = useId();
	useEffect(() => {
		if (body.current) body.current.inert = !open;
	}, [open]);
	useEffect(() => {
		const trigger = header.current;
		if (!trigger || !("IntersectionObserver" in window)) return;
		let previousY = window.scrollY;
		const observer = new IntersectionObserver(([entry]) => {
			const movingUp = window.scrollY < previousY;
			previousY = window.scrollY;
			const returningToHeading = movingUp && entry.isIntersecting &&
				entry.boundingClientRect.top <= (entry.rootBounds?.top ?? 0);
			if (entry.isIntersecting && !returningToHeading) {
				setVisited(true);
				setOpen(true);
			} else if ((returningToHeading || entry.boundingClientRect.top >= (entry.rootBounds?.bottom ?? window.innerHeight))
				&& !body.current?.contains(document.activeElement)) {
				setOpen(false);
			}
		}, {rootMargin: "-18% 0px -12% 0px"});
		observer.observe(trigger);
		return () => observer.disconnect();
	}, []);
	return <div className="home-disclosure" data-open={open}>
		<h3><button ref={header} type="button" aria-expanded={open} aria-controls={id} onClick={() => {
			setVisited(true); setOpen(v => !v);
		}}>{title}<ChevronDown size={18}/></button></h3>
		<div className="home-disclosure-motion" id={id} ref={body} aria-hidden={!open}>
			<div><div className="home-disclosure-body">{visited && children}</div></div>
		</div>
	</div>;
}
export default function CommunityDetails() {
	const panels = [
		{
			title: "Ấn phẩm và thương hiệu phân phối",
			body: (
				<>
					<Banner />
					<Partners />
				</>
			),
		},
		{
			title: "Hình ảnh hoạt động và cửa hàng đối tác",
			body: <Gallery />,
		},
		{ title: "Gửi yêu cầu tư vấn cho Phúc Long", body: <Contact /> },
	];
	return (
		<>
			{panels.map((p) => (
				<Panel key={p.title} title={p.title}>{p.body}</Panel>
			))}
		</>
	);
}
