import type { ReactNode } from "react";
export const dynamic="force-dynamic";
export const metadata = {
	title: "Thư viện kỹ thuật",
	description:
		"Tài liệu sản phẩm và kiến thức bảo dưỡng dành cho khách hàng Phúc Long.",
	robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: ReactNode }) {
	return children;
}
