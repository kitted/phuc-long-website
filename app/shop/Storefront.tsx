import Link from "next/link";
import {
	ArrowRight,
	ArrowUpRight,
	BatteryCharging,
	CircleDot,
	Disc3,
	Droplet,
	Layers,
	Package,
	Settings,
	Wrench,
	Zap,
} from "lucide-react";
import SubLayout from "../subLayout";
import Footer from "../components/footer";
import { Category } from "./model";
export { ItemCards } from "./ItemCards";

export function Frame({ children }: { children: React.ReactNode }) {
	return (
		<>
			<SubLayout>
				<main className="shop-main">{children}</main>
			</SubLayout>
			<Footer />
		</>
	);
}
export function SectionTitle({
	kicker,
	title,
	href,
	link,
}: { kicker: string; title: string; href?: string; link?: string }) {
	return (
		<div className="shop-section-title">
			<div>
				<span className="shop-kicker">{kicker}</span>
				<h2>{title}</h2>
			</div>
			{href && (
				<Link href={href} className="shop-text-link">
					{link || "Xem tất cả"} <ArrowRight size={16} />
				</Link>
			)}
		</div>
	);
}
const icons: Record<string, typeof Droplet> = {
	"dau-nhon": Droplet,
	"ac-quy": BatteryCharging,
	"bo-thang": Disc3,
	"nhong-xich": Settings,
	"vo-xe-may": CircleDot,
	"do-dien": Zap,
	"loc-gio-loc-nhot": Layers,
	"day-xe-may": Wrench,
};
export function Categories({
	categories,
	active,
}: { categories: Category[]; active?: string }) {
	return (
		<nav className="shop-categories" aria-label="Nhóm sản phẩm">
			{categories.map((c) => {
				const Icon = icons[c.slug] || Package;
				return (
					<Link
						href={"/product/" + encodeURIComponent(c.slug)}
						key={c.slug}
						aria-current={active === c.slug ? "page" : undefined}
					>
						<Icon size={20} strokeWidth={1.6} />
						{c.name}
						<ArrowUpRight size={13} />
					</Link>
				);
			})}
		</nav>
	);
}
