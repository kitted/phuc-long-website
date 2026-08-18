"use client";

import { useParams } from "next/navigation";
import WebsiteContentDetail from "@/app/components/websiteContentDetail";

export default function NewsDetailPage() {
  const params = useParams();
  return <WebsiteContentDetail slug={String(params.slug || "")} fallbackType="news" />;
}
