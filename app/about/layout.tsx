import type { ReactNode } from "react";
export const metadata = {
	title: "Về nhà phân phối Phúc Long",
	description:
		"Phụ tùng và dầu nhớt cho tiệm sửa xe, cửa hàng và đại lý tại miền Tây.",
	alternates: { canonical: "/about" },
};
export default function Layout({ children }: { children: ReactNode }) {
	return children;
}
