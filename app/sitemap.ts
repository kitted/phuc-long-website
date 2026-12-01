import type { MetadataRoute } from "next";
import { catalog } from "./shop/catalog";
import { itemUrl } from "./shop/model";
import { news } from "./data/news";
import { slugify } from "./lib/slugify";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const { categories, items } = await catalog();
	const paths = [
		"/home",
		"/product",
		"/about",
		"/contact",
		"/news",
		"/recruitment",
		"/policy",
		"/help",
		"/payment",
		"/landing/macan",
		"/landing/plusex/bo-dum",
		...categories.map((c) => "/product/" + encodeURIComponent(c.slug)),
		...items.map(itemUrl),
		...news.map((n) => "/news/" + slugify(n.title)),
	];
	return Array.from(new Set(paths), (path) => ({
		url: "https://phutungdaunhot.com" + path,
	}));
}
