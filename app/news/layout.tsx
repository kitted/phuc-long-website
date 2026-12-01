import type { ReactNode } from "react";
export const dynamic = "force-dynamic";
export const metadata = {
	title: "Tạp chí Phúc Long",
	description: "Tin ngành xe, hoạt động và câu chuyện từ thị trường phụ tùng.",
	alternates: { canonical: "/news" },
};
export default function Layout({ children }: { children: ReactNode }) {
	return children;
}
