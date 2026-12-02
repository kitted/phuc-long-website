export const dynamic = "force-dynamic";
import Link from "next/link";
import {
	ArrowRight,
	ArrowUpRight,
	Headphones,
	ListChecks,
	ShoppingBag,
} from "lucide-react";
import { Frame, SectionTitle, Categories } from "../shop/Storefront";
import { catalog } from "../shop/catalog";
import FeaturedProducts from "./FeaturedProducts";
import CommunityDetails from "./CommunityDetails";
import HomeMotion from "./HomeMotion";
import "./home-motion.css";

export const metadata = {
	title: "Phụ tùng xe máy & dầu nhớt PlusEx Phúc Long",
	description:
		"Tra cứu phụ tùng, dầu nhớt PlusEx, thông số sản phẩm và đặt hàng từ nhà phân phối Phúc Long tại Cần Thơ.",
	alternates: { canonical: "/home" },
};
export default async function Home() {
	const { categories, items } = await catalog();
	const priority = ["dau-nhon", "bo-thang", "nhong-xich", "ac-quy"];
	const featured = priority
		.map((c) => items.find((p) => p.category === c))
		.filter((p): p is typeof items[number] => !!p);
	const picks = [
		...featured,
		...items.filter((p) => !featured.includes(p)),
	];
	return (
		<Frame>
			<HomeMotion>
			<section className="shop-hero">
				<div className="shop-width shop-hero-grid">
					<div className="shop-hero-copy">
						<span className="shop-kicker">NHÀ PHÂN PHỐI PHÚC LONG</span>
						<h1>
							Phụ tùng xe máy
							<br />
							&amp; <em>dầu nhớt.</em>
						</h1>
						<p>
							Tra thông số, chọn phụ tùng và dầu nhớt cho từng lần bảo dưỡng.
							Phúc Long đồng hành cùng tiệm sửa xe và đại lý tại miền Tây.
						</p>
						<div className="shop-actions">
							<Link className="shop-primary" href="/product">
								Khám phá sản phẩm <ArrowRight size={18} />
							</Link>
							<Link className="shop-text-link" href="/contact">
								Liên hệ tư vấn <ArrowUpRight size={16} />
							</Link>
						</div>
					</div>
					<Link
						href={categories.some(c => c.slug === "dau-nhon") ? "/product/dau-nhon" : "/product"}
						className="shop-hero-plate"
						aria-label="Khám phá các dòng dầu nhớt PlusEx"
					>
						<span className="plate-top">
							PLUSEX <i>/</i> LUBRICANTS
						</span>
						<span aria-hidden="true" className="plate-watermark">
							4T
						</span>
						<span className="home-oil-trio" aria-hidden="true">
							<img src="/plusex-15w40.webp" alt="" />
							<img src="/plusex-scooter-hero.webp" alt="" fetchPriority="high" />
							<img src="/plusex-20w50.webp" alt="" />
						</span>
						<span className="plate-base">
							<span>
								<small>BỘ SƯU TẬP DẦU NHỚT</small>
								<strong>PlusEx 4T</strong>
							</span>
							<b>15W-40 · 10W-40 · 20W-50</b>
						</span>
					</Link>
				</div>
			</section>
			<div className="shop-service">
				<div className="shop-width">
					{[
						[ListChecks, "Tra thông số", "/product"],
						[ShoppingBag, "Quản lý giỏ hàng", "/cart"],
						[Headphones, "Tư vấn chọn phụ tùng", "/contact"],
					].map(([icon, label, href]) => {
						const Icon = icon as typeof ListChecks;
						return (
							<Link key={String(href)} href={String(href)}>
								<Icon size={20} />
								{String(label)}
								<ArrowUpRight size={14} />
							</Link>
						);
					})}
				</div>
			</div>
			<section className="shop-width shop-section" data-home-scene="circuit">
				<SectionTitle
					kicker="01 / CATALOGUE"
					title="Tìm theo danh mục"
					href="/product"
				/>
				<Categories categories={categories} />
			</section>
			<section className="shop-wash" data-home-scene="deck">
				<div className="shop-width shop-section">
					<SectionTitle
						kicker="02 / SẢN PHẨM"
						title="Khám phá sản phẩm"
						href="/product"
						link="Đến cửa hàng"
					/>
					<FeaturedProducts items={picks} categories={categories} />
				</div>
			</section>
			<section className="shop-width shop-section" data-home-scene="optics">
				<SectionTitle kicker="03 / CHUYÊN ĐỀ" title="Bố thắng PlusEx & Macan" />
				<div className="shop-features">
					<Link href="/landing/plusex/bo-dum">
						<img
							className="shop-story-photo"
							src="/plusex-drum-test.webp"
							alt=""
							width={480}
							height={854}
							loading="lazy"
							decoding="async"
						/>
						<small>PLUSEX / HỆ THỐNG PHANH</small>
						<strong>Bố đùm PlusEx</strong>
						<span>
							Xem cấu tạo và ứng dụng <ArrowRight size={17} />
						</span>
					</Link>
					<Link href="/landing/macan">
						<img
							className="shop-story-pack"
							src="/macan-pack.webp"
							alt=""
							width={560}
							height={315}
							loading="lazy"
							decoding="async"
						/>
						<small>MACAN / HỆ THỐNG PHANH</small>
						<strong>Bố thắng đĩa Macan</strong>
						<span>
							Khám phá dòng sản phẩm <ArrowRight size={17} />
						</span>
					</Link>
				</div>
			</section>
			<section className="shop-width shop-section shop-company" data-home-scene="network">
				<SectionTitle
					kicker="04 / PHÚC LONG"
					title="Đồng hành cùng cửa hàng xe máy"
					href="/about"
					link="Về Phúc Long"
				/>
				<p>
					Thông tin nhà phân phối, các thương hiệu và hoạt động tại cửa hàng đối
					tác.
				</p>
				<CommunityDetails />
			</section>
			</HomeMotion>
		</Frame>
	);
}
