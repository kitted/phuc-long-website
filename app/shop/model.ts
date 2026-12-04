export type Category = { slug: string; name: string; id?: string };
export type Item = {
	id?: string;
	slug: string;
	category: string;
	name: string;
	image: string;
	summary: string;
	price: number | null;
	code?: string;
};
export type Line = Pick<
	Item,
	"id" | "slug" | "category" | "name" | "image" | "price"
> & { quantity: number };
export const itemUrl = (p: Pick<Item, "category" | "slug">) =>
	`/product/${encodeURIComponent(p.category)}/${encodeURIComponent(p.slug)}`;
export const money = (n: number) =>
	new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(
		n,
	);
export const validId = (id: unknown): id is string =>
	typeof id === "string" && /^[0-9a-f]{24}$/i.test(id);
export const lineKey = (p: Pick<Item, "id" | "category" | "slug">) =>
	p.id || itemUrl(p);
export function photo(src: string, width: number) {
	return src.startsWith("https://res.cloudinary.com/")
		? src.replace(
				"/image/upload/v",
				`/image/upload/f_auto,q_auto,c_limit,w_${width}/v`,
		  )
		: src;
}

/** Use the full product photo for legacy catalogue URLs with a plain centre crop.
 * Leave deliberate offsets, overlays, signed URLs and campaign artwork alone. */
export function productPhoto(src: string, width: number) {
	const original = src.replace(
		/^(https:\/\/res\.cloudinary\.com\/(?:dkxb7klnn|drqacgi7a)\/image\/upload\/)c_crop(?:,(?:[wh]_\d+|ar_\d+:\d+))+\/(?=v\d+\/)/,
		"$1",
	);
	return photo(original, width);
}
