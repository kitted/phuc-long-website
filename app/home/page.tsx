export const dynamic = "force-dynamic";
import Link from "next/link";
import {
	ArrowRight,
	ArrowUpRight,
	Headphones,
	ListChecks,
	ShoppingBag,
} from "lucide-react";
import { Frame, SectionTitle, Categories, ItemCards } from "../shop/Storefront";
import { catalog } from "../shop/catalog";
import { itemUrl } from "../shop/model";
import CommunityDetails from "./CommunityDetails";
import "./home-motion.css";

export const metadata = {
	title: "Phụ tùng xe máy & dầu nhớt PlusEx Phúc Long",
	description:
		"Tra cứu phụ tùng, dầu nhớt PlusEx, thông số sản phẩm và đặt hàng từ nhà phân phối Phúc Long tại Cần Thơ.",
	alternates: { canonical: "/home" },
};
export default async function Home() {
	const { categories, items } = await catalog();
	const hero = items.find((p) => p.slug === "mco-plusex-scooter-10w40");
	const priority = ["dau-nhon", "bo-thang", "nhong-xich", "ac-quy"];
	const featured = priority
		.map((c) => items.find((p) => p.category === c))
		.filter((p): p is typeof items[number] => !!p);
	const picks = [
		...featured,
		...items.filter((p) => !featured.includes(p)),
	].slice(0, 4);
	return (
		<Frame>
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
						href={hero ? itemUrl(hero) : "/product"}
						className="shop-hero-plate"
						aria-label="Khám phá dầu nhớt PlusEx Scooter"
					>
						<span className="plate-top">
							PLUSEX <i>/</i> LUBRICANTS
						</span>
						<span aria-hidden="true" className="plate-watermark">
							4T
						</span>
						<img
							src="/plusex-scooter-10w40.webp"
							alt="Chai dầu nhớt PlusEx Scooter SAE 10W-40, dung tích 0,8 lít"
							width={840}
							height={600}
							fetchPriority="high"
						/>
						<span className="plate-base">
							<span>
								<small>DẦU NHỚT XE TAY GA</small>
								<strong>PlusEx Scooter</strong>
							</span>
							<b>SAE 10W-40</b>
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
			<section className="shop-width shop-section">
				<SectionTitle
					kicker="01 / CATALOGUE"
					title="Tìm theo danh mục"
					href="/product"
				/>
				<Categories categories={categories} />
			</section>
			<section className="shop-wash">
				<div className="shop-width shop-section">
					<SectionTitle
						kicker="02 / SẢN PHẨM"
						title="Khám phá sản phẩm"
						href="/product"
						link="Đến cửa hàng"
					/>
					<ItemCards items={picks} categories={categories} />
				</div>
			</section>
			<section className="shop-width shop-section">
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
			<section className="shop-width shop-section shop-company">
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
		</Frame>
	);
}
