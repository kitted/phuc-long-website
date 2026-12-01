export const dynamic = "force-dynamic";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Frame } from "../../../shop/Storefront";
import { detail } from "../../../shop/catalog";
import { itemUrl } from "../../../shop/model";
import ProductDetail from "../../../components/productDetail";
type Props = { params: { categoryId: string; id: string } };
export async function generateMetadata({ params }: Props) {
	const d = await detail(params.categoryId, params.id);
	if (!d) return {};
	const { item: p } = d;
	return {
		title: p.name,
		description: p.summary || p.name + " tại Phúc Long.",
		alternates: { canonical: itemUrl(p) },
		openGraph: {
			title: p.name,
			description: p.summary,
			url: itemUrl(p),
			images: p.image ? [p.image] : [],
		},
	};
}
export default async function Page({ params }: Props) {
	const d = await detail(params.categoryId, params.id);
	if (!d) notFound();
	const { item, original, group } = d;
	const schema = {
		"@context": "https://schema.org",
		"@type": "Product",
		name: item.name,
		image: item.image || undefined,
		description: item.summary || undefined,
		sku: item.code,
		category: group.name,
		...(item.id && item.price
			? {
					offers: {
						"@type": "Offer",
						price: item.price,
						priceCurrency: "VND",
						url: "https://phutungdaunhot.com" + itemUrl(item),
					},
			  }
			: {}),
	};
	return (
		<Frame>
			<div className="shop-width shop-section">
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(schema).replace(/</g, "\\u003c"),
					}}
				/>
				<nav className="shop-crumb" aria-label="Đường dẫn">
					<Link href="/home">Trang chủ</Link> /{" "}
					<Link href="/product">Sản phẩm</Link> /{" "}
					<Link href={"/product/" + item.category}>{group.name}</Link>
				</nav>
				<ProductDetail
					key={itemUrl(item)}
					item={item}
					product={{
						...original,
						title: item.name,
						shortDescription: item.summary,
						image: item.image,
						gallery: d.gallery,
						description: d.description,
						stock: undefined,
						discountPrice: undefined,
					}}
				/>
				{item.slug === "bo-thang-macan-inc-thailand" && (
					<Link className="shop-text-link" href="/landing/macan">
						Xem chuyên trang Macan →
					</Link>
				)}
			</div>
		</Frame>
	);
}
