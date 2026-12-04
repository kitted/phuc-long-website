import Link from "next/link";
import { Package } from "lucide-react";
import { AddButton } from "./cart";
import { Category, Item, itemUrl, money, productPhoto } from "./model";

export function ItemCards({
	items,
	categories,
}: { items: Item[]; categories: Category[] }) {
	return (
		<div className="shop-products">
			{items.map((p) => (
				<article className="shop-product" key={itemUrl(p)}>
					<Link
						className="shop-product-photo"
						href={itemUrl(p)}
						tabIndex={-1}
						aria-hidden="true"
					>
						{p.image ? (
							<img
								src={productPhoto(p.image, 520)}
								width={400}
								height={300}
								alt=""
								loading="lazy"
								decoding="async"
							/>
						) : (
							<Package size={58} />
						)}
					</Link>
					<div className="shop-card-body">
						<small>{categories.find((c) => c.slug === p.category)?.name}</small>
						<h3>
							<Link href={itemUrl(p)}>{p.name}</Link>
						</h3>
						<div>
							<strong>
								{p.price !== null ? money(p.price) : "Liên hệ báo giá"}
							</strong>
							<AddButton item={p} compact />
						</div>
					</div>
				</article>
			))}
		</div>
	);
}
