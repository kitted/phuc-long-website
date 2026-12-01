"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
const Banner = dynamic(() => import("./HomeBanner"));
const Partners = dynamic(() => import("../components/horizontalSlider"));
const Activities = dynamic(() => import("../components/activities"));
const Stores = dynamic(() => import("../components/storeSlider"));
const Contact = dynamic(() => import("../components/contactForm"));
export default function CommunityDetails() {
	const [open, setOpen] = useState<Record<string, boolean>>({});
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
			body: (
				<>
					<Activities />
					<Stores />
				</>
			),
		},
		{ title: "Gửi yêu cầu tư vấn cho Phúc Long", body: <Contact /> },
	];
	return (
		<>
			{panels.map((p) => (
				<details
					key={p.title}
					onToggle={(e) => {
						const active = e.currentTarget.open;
						setOpen((prev) => ({ ...prev, [p.title]: active }));
					}}
				>
					<summary>{p.title}</summary>
					{open[p.title] && p.body}
				</details>
			))}
		</>
	);
}
