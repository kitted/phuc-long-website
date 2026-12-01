export const dynamic = "force-dynamic";
import { CatalogPage, Query } from "../../shop/CatalogPage";
import { catalog } from "../../shop/catalog";
type Props = { params: { categoryId: string }; searchParams: Query };
export async function generateMetadata({ params, searchParams }: Props) {
	const c = (await catalog()).categories.find(
		(v) => v.slug === params.categoryId,
	);
	return c
		? {
				title: c.name + " | Danh mục sản phẩm",
				description:
					"Xem thông tin và lựa chọn " + c.name + " trong catalogue Phúc Long.",
				alternates: {
					canonical:
						"/product/" +
						c.slug +
						(searchParams.page
							? "?page=" + encodeURIComponent(searchParams.page)
							: ""),
				},
				robots:
					searchParams.q || searchParams.sub
						? { index: false, follow: true }
						: undefined,
		  }
		: {};
}
export default function Page({ params, searchParams }: Props) {
	return <CatalogPage category={params.categoryId} query={searchParams} />;
}
