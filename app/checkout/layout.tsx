import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Đặt hàng",
  description: "Đặt hàng phụ tùng và dầu nhớt Phúc Long.",
};

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
