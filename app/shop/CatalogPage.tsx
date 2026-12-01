import Link from "next/link";
import { notFound } from "next/navigation";
import { Search } from "lucide-react";
import { catalog } from "./catalog";
import { Frame, Categories, ItemCards } from "./Storefront";
import { productsList } from "../data/listProducts";
import MenuProduction from "../components/menuProductions";
export type Query = {
	q?: string;
	search?: string;
	sub?: string;
	page?: string;
};
const fold = (s: string) =>
	s
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/đ/gi, "d")
		.toLowerCase();
export async function CatalogPage({
	category,
	query,
}: { category?: string; query: Query }) {
	const { items, categories } = await catalog();
	const group = categories.find((c) => c.slug === category);
	if (category && !group) notFound();
	const q = String(query.q || query.search || query.sub || "")
		.trim()
		.slice(0, 100);
	const words = fold(q).split(/[-\s]+/).filter(Boolean);
	const matches = items.filter(
		(p) =>
			(!category || p.category === category) &&
			words.every((w) =>
				fold([p.name, p.code, p.slug, p.summary].join(" ")).includes(w),
			),
	);
	const pages = Math.ceil(matches.length / 16),
		page = Math.min(
			Math.max(1, Number.parseInt(query.page || "1") || 1),
			pages || 1,
		);
	const url = category
		? "/product/" + encodeURIComponent(category)
		: "/product";
	const guide = productsList.find((c) => c.url === category)?.menu;
	return (
		<Frame>
			<div className="shop-width shop-section">
				<nav className="shop-crumb" aria-label="Đường dẫn">
					<Link href="/home">Trang chủ</Link> /{" "}
					<Link href="/product">Sản phẩm</Link>
					{group && " / " + group.name}
				</nav>
				<span className="shop-kicker">PHÚC LONG / CATALOGUE</span>
				<h1 className="shop-title">
					{group?.name || "Cửa hàng phụ tùng & dầu nhớt"}
				</h1>
				<p className="shop-lead">
					Tra theo tên, mã hoặc thông số để tìm sản phẩm phù hợp.
				</p>
				<Categories active={category} categories={categories} />
				<div className="shop-results">
					<strong>
						{matches.length} sản phẩm{q && " · " + q}
					</strong>
					<form className="shop-search" action={url}>
						<Search size={18} />
						<input
							name="q"
							aria-label="Lọc sản phẩm"
							type="search"
							defaultValue={q}
							placeholder="Tìm trong danh mục…"
							maxLength={100}
						/>
						<button>Tìm</button>
					</form>
				</div>
				{matches.length ? (
					<ItemCards
						items={matches.slice((page - 1) * 16, page * 16)}
						categories={categories}
					/>
				) : (
					<p className="shop-empty">
						Không có sản phẩm phù hợp.{" "}
						<Link href="/product">Xem toàn bộ catalogue</Link>
					</p>
				)}
				{pages > 1 && (
					<nav className="shop-pages" aria-label="Trang sản phẩm">
						{Array.from({ length: pages }, (_, i) => (
							<Link
								key={i}
								aria-current={page === i + 1 ? "page" : undefined}
								href={
									url +
									"?" +
									new URLSearchParams({
										...(q ? { q } : {}),
										page: String(i + 1),
									})
								}
							>
								{i + 1}
							</Link>
						))}
					</nav>
				)}
				{guide && <MenuProduction title={group!.name} data={guide} />}
			</div>
		</Frame>
	);
}
