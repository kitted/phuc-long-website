import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tuyển dụng",
  description:
    "Cơ hội nghề nghiệp tại NPP Phụ Tùng Dầu Nhớt Phúc Long: Sale thị trường và Sale Online.",
};

export default function RecruitmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
