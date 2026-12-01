import type { ReactNode } from "react";
export const metadata = {
	title: "Thông tin và chính sách công ty",
	description:
		"Tìm hiểu về đối tác phân phối và liên hệ Phúc Long để được giải đáp chính sách bán hàng.",
	alternates: { canonical: "/policy" },
};
export default function Layout({ children }: { children: ReactNode }) {
	return children;
}
