import { news } from "../../data/news";
import { slugify } from "../../lib/slugify";
import { notFound } from "next/navigation";
export function generateMetadata({ params }: { params: { slug: string } }) {
	const n = news.find((p) => slugify(p.title) === params.slug);
	if (!n) notFound();
	return {
		title: n.title,
		description: n.banner.description?.[0] || n.banner.title,
		alternates: { canonical: "/news/" + params.slug },
		openGraph: {
			type: "article",
			title: n.title,
			url: "/news/" + params.slug,
			images: n.banner.image ? [n.banner.image] : [],
		},
	};
}
export default function Layout({ children }: { children: React.ReactNode }) {
	return children;
}
