import Link from "next/link";
export function SectionIntro({
	label,
	title,
	description,
}: { label: string; title: string; description: string }) {
	return (
		<header className="shop-intro">
			<div className="shop-width">
				<nav className="shop-crumb" aria-label="Đường dẫn">
					<Link href="/home">Trang chủ</Link> / {label}
				</nav>
				<span className="shop-kicker">PHÚC LONG / {label}</span>
				<h1 className="shop-title">{title}</h1>
				<p className="shop-lead">{description}</p>
			</div>
		</header>
	);
}
