"use client";

import type { Category, Item } from "../shop/model";
import { ItemCards } from "../shop/ItemCards";
import { RotationControls, useRotation } from "./Rotation";

export default function FeaturedProducts({ items, categories }: {items: Item[]; categories: Category[]}) {
	const count = Math.ceil(items.length / 4);
	const rotation = useRotation(count);
	const group = Array.from({length: Math.min(4, items.length)}, (_, i) => items[(rotation.index * 4 + i) % items.length]);
	return <div ref={rotation.ref}>
		<div data-slides key={rotation.index}>
			<ItemCards items={group} categories={categories}/>
		</div>
		<RotationControls label="Sản phẩm" rotation={rotation} count={count}/>
	</div>;
}
