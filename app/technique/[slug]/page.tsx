"use client";

import { useParams } from "next/navigation";
import WebsiteContentDetail from "@/app/components/websiteContentDetail";
import CustomerAccessGate from "@/app/components/customerAccessGate";

export default function TechniqueDetailPage() {
  const params = useParams();
  return <CustomerAccessGate><WebsiteContentDetail slug={String(params.slug || "")} fallbackType="technique" /></CustomerAccessGate>;
}
