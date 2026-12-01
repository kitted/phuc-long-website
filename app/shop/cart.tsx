"use client";
import {
	createContext,
	useContext,
	useEffect,
	useState,
	type ReactNode,
} from "react";
import Link from "next/link";
import { Check, ShoppingBag, Plus } from "lucide-react";
import { Item, Line, lineKey, validId } from "./model";

const key = "phuclong:cart:v1";
function read(): Line[] {
	try {
		const value: unknown = JSON.parse(localStorage.getItem(key) || "[]");
		return Array.isArray(value)
			? value.filter(
					(v): v is Line =>
						v &&
						typeof v.category === "string" &&
						typeof v.slug === "string" &&
						typeof v.name === "string" &&
						typeof v.image === "string" &&
						(!v.id || validId(v.id)) &&
						(v.price === null || (Number.isFinite(v.price) && v.price > 0)) &&
						Number.isInteger(v.quantity) &&
						v.quantity > 0 &&
						v.quantity <= 999,
			  )
			: [];
	} catch {
		return [];
	}
}
type Cart = {
	lines: Line[];
	ready: boolean;
	add: (p: Item) => void;
	change: (key: string, qty: number) => void;
	clear: () => void;
};
const Context = createContext<Cart | null>(null);
export function CartProvider({ children }: { children: ReactNode }) {
	const [lines, setLines] = useState<Line[]>([]);
	const [ready, setReady] = useState(false);
	useEffect(() => {
		setLines(read());
		setReady(true);
		const sync = (e: StorageEvent) => {
			if (e.key === key || e.key === null) setLines(read());
		};
		window.addEventListener("storage", sync);
		return () => window.removeEventListener("storage", sync);
	}, []);
	const commit = (next: Line[]) => {
		setLines(next);
		try {
			localStorage.setItem(key, JSON.stringify(next));
		} catch {}
	};
	const change = (id: string, quantity: number) =>
		commit(
			lines
				.map((l) =>
					lineKey(l) === id ? { ...l, quantity: Math.min(999, quantity) } : l,
				)
				.filter((l) => l.quantity > 0),
		);
	const add = ({ id, slug, category, name, image, price }: Item) => {
		const line = { id, slug, category, name, image, price, quantity: 1 };
		const existing = lines.find((l) => lineKey(l) === lineKey(line));
		if (existing) change(lineKey(line), existing.quantity + 1);
		else commit([...lines, line]);
	};
	return (
		<Context.Provider
			value={{ lines, ready, add, change, clear: () => commit([]) }}
		>
			{children}
		</Context.Provider>
	);
}
export function useCart() {
	const ctx = useContext(Context);
	if (!ctx) throw new Error("CartProvider required");
	return ctx;
}
export function CartLink() {
	const { lines } = useCart();
	const count = lines.reduce((a, l) => a + l.quantity, 0);
	return (
		<Link
			className="shop-cart-link"
			href="/cart"
			aria-label={`Giỏ hàng, ${count} sản phẩm`}
		>
			<ShoppingBag size={19} />
			<span>Giỏ hàng</span>
			<b>{count}</b>
		</Link>
	);
}
export function AddButton({
	item,
	compact = false,
}: { item: Item; compact?: boolean }) {
	const { ready, add } = useCart();
	const [added, setAdded] = useState(false);
	useEffect(() => {
		if (!added) return;
		const t = setTimeout(() => setAdded(false), 1900);
		return () => clearTimeout(t);
	}, [added]);
	const label = added ? "Đã thêm" : "Thêm vào giỏ";
	return (
		<button
			type="button"
			disabled={!ready}
			className={compact ? "shop-card-add" : "shop-primary"}
			aria-label={label + " · " + item.name}
			onClick={() => {
				add(item);
				setAdded(true);
			}}
		>
			{added ? <Check size={18} /> : <Plus size={18} />}
			<span className={compact ? "sr-only" : ""} aria-live="polite">
				{label}
			</span>
		</button>
	);
}
