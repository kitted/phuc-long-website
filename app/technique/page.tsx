import Link from "next/link";
import { Search } from "lucide-react";
import { currentCustomer } from "../shop/customer-session";
import MemberGate from "./MemberGate";
import { Frame } from "../shop/Storefront";
import { SectionIntro } from "../components/SectionIntro";
import { technique } from "../data/technique";
import { techniqueV2 } from "../data/techniqueV2";
import { slugify } from "../lib/slugify";
import { photo } from "../shop/model";
export default function Page({
	searchParams,
}: { searchParams: { search?: string; type?: string; page?: string } }) {
	if (!currentCustomer()) return <MemberGate />;
	const search = String(searchParams.search || "")
			.trim()
			.slice(0, 100),
		type = String(searchParams.type || "");
	const matches = [...techniqueV2, ...technique]
		.filter(
			(t) =>
				(!type || [t.type].flat().includes(type)) &&
				[t.title, t.writer, t.banner.title, ...t.tag]
					.join(" ")
					.toLocaleLowerCase("vi")
					.includes(search.toLocaleLowerCase("vi")),
		)
		.sort((a, b) => b.id - a.id);
	const pages = Math.ceil(matches.length / 9),
		page = Math.min(
			pages || 1,
			Math.max(1, parseInt(searchParams.page || "1", 10) || 1),
		);
	return (
		<Frame>
			<SectionIntro
				label="Kỹ thuật"
				title="Thư viện kỹ thuật"
				description="Hướng dẫn bảo dưỡng, thông số sản phẩm và kiến thức thực hành cho cửa hàng xe máy."
			/>
			<div className="shop-width shop-section">
				<div className="shop-results">
					<strong>{matches.length} bài viết</strong>
					<form action="/technique" className="shop-search">
						<Search size={18} />
						<input
							aria-label="Tìm bài kỹ thuật"
							name="search"
							defaultValue={search}
							type="search"
							placeholder="Tìm tài liệu…"
						/>
						{type && <input type="hidden" name="type" value={type} />}
						<button>Tìm</button>
					</form>
				</div>
				<div className="shop-reading">
					{matches.slice((page - 1) * 9, page * 9).map((t) => (
						<Link
							key={slugify(t.title)}
							href={"/technique/" + slugify(t.title)}
						>
							<img src={photo(t.banner.image, 600)} alt="" loading="lazy" />
							<small>
								{t.writer} · {t.time}
							</small>
							<h2>{t.title}</h2>
							<p>{t.banner.title}</p>
						</Link>
					))}
				</div>
				{!matches.length && <p>Không tìm thấy tài liệu phù hợp.</p>}
				{pages > 1 && (
					<nav className="shop-pages" aria-label="Trang bài kỹ thuật">
						{Array.from({ length: pages }, (_, i) => (
							<Link
								key={i}
								aria-current={i + 1 === page ? "page" : undefined}
								href={
									"/technique?" +
									new URLSearchParams({
										...(search ? { search } : {}),
										...(type ? { type } : {}),
										page: String(i + 1),
									})
								}
							>
								{i + 1}
							</Link>
						))}
					</nav>
				)}
			</div>
		</Frame>
	);
}
