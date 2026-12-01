import { cache } from "react";
import { productsList } from "../data/listProducts";
import { Category, Item, validId } from "./model";

export const backend =
	(process.env.BACKEND_API_URL || "http://localhost:3000").replace(/\/+$/, "") +
	"/public/website";
type Catalog = { categories: Category[]; items: Item[]; live: boolean };
type ApiProduct = {
	id: string;
	slug?: string;
	name: string;
	categoryId: string;
	imageUrls?: string[];
	shortDescription?: string;
	sellPrice?: number;
	code: string;
	available?: boolean;
	descriptionHtml?: string;
};
const legacy = productsList.flatMap((c) => c.products.map((p) => ({ c, p })));
const last = (path: string) => path.split("/").filter(Boolean).pop() || path;
export const legacyProduct = (category: string, slug: string) =>
	legacy.find(
		({ c, p }) =>
			c.url === category && last(p.url).toLowerCase() === slug.toLowerCase(),
	)?.p;
async function read<T>(path: string): Promise<T> {
	const response = await fetch(backend + path, {
		cache: "no-store",
		signal: AbortSignal.timeout(4500),
	});
	if (!response.ok) throw new Error("Catalogue unavailable");
	return response.json();
}
export const catalog = cache(async (): Promise<Catalog> => {
	try {
		type Page = { data: ApiProduct[]; meta: { totalPages: number } };
		const [groups, first] = await Promise.all([
			read<{ data: Required<Category>[] }>("/categories"),
			read<Page>("/products?limit=100&page=1"),
		]);
		const rest = await Promise.all(
			Array.from({ length: Math.max(0, first.meta.totalPages - 1) }, (_, i) =>
				read<Page>(`/products?limit=100&page=${i + 2}`),
			),
		);
		const categories = groups.data.map(({ id, slug, name }) => ({
			id,
			slug: slug || id,
			name,
		}));
		const items = [first, ...rest]
			.flatMap((page) => page.data)
			.filter((p) => validId(p.id) && p.available !== false)
			.map((p) => {
				const category =
					categories.find((c) => c.id === p.categoryId)?.slug || "khac";
				const slug = p.slug || p.id;
				const original = legacyProduct(category, slug);
				return {
					id: p.id,
					code: p.code,
					slug,
					category,
					name: p.name,
					image: p.imageUrls?.find(Boolean) || original?.image || "",
					summary: p.shortDescription || original?.shortDescription || "",
					price:
						typeof p.sellPrice === "number" && p.sellPrice > 0
							? p.sellPrice
							: null,
				};
			});
		if (
			items.some((p) => p.category === "khac") &&
			!categories.some((c) => c.slug === "khac")
		)
			categories.push({ id: "", slug: "khac", name: "Sản phẩm khác" });
		return { categories, items, live: true };
	} catch {
		return {
			live: false,
			categories: productsList.map((c) => ({ slug: c.url, name: c.title })),
			items: legacy.map(({ c, p }) => ({
				slug: last(p.url),
				category: c.url,
				name: p.name,
				image: p.image,
				summary: p.shortDescription || "",
				price: null,
			})),
		};
	}
});
export const detail = cache(async (category: string, slug: string) => {
	const store = await catalog();
	const item = store.items.find(
		(p) =>
			p.category === category && p.slug.toLowerCase() === slug.toLowerCase(),
	);
	if (!item) return null;
	const original = legacyProduct(category, slug);
	const api = item.id
		? await read<{ data: ApiProduct }>(
				"/products/" + encodeURIComponent(item.id),
		  ).catch(() => null)
		: null;
	return {
		item,
		group: store.categories.find((c) => c.slug === category)!,
		original,
		gallery: api?.data.imageUrls?.length
			? api.data.imageUrls
			: original?.gallery || [],
		description: api?.data.descriptionHtml || original?.description || "",
	};
});
