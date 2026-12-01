export const dynamic = "force-dynamic";
import { CatalogPage, Query } from "../shop/CatalogPage";
export function generateMetadata({ searchParams }: { searchParams: Query }) {
	return {
		title: "Cửa hàng phụ tùng và dầu nhớt",
		description:
			"Catalogue Phúc Long: tìm dầu nhớt, bố thắng, nhông xích, ắc quy và phụ tùng theo tên hoặc mã sản phẩm.",
		alternates: {
			canonical: searchParams.page
				? "/product?page=" + encodeURIComponent(searchParams.page)
				: "/product",
		},
		robots:
			searchParams.q || searchParams.search
				? { index: false, follow: true }
				: undefined,
	};
}
export default function Page({ searchParams }: { searchParams: Query }) {
	return <CatalogPage query={searchParams} />;
}
