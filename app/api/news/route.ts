import { NextResponse } from "next/server";
import { news } from "@/app/data/news";
import { backendRequest } from "@/app/lib/backend";
import { adaptWebsiteContent } from "@/app/lib/contentAdapter";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  try {
    const query = new URLSearchParams({ type: "NEWS", page: searchParams.get("page") || "1", limit: searchParams.get("limit") || "100" });
    if (searchParams.get("search")) query.set("search", searchParams.get("search")!);
    const result = await backendRequest(`/public/website/contents?${query}`);
    if (!result.data?.length) return NextResponse.json({ data: news, total: news.length, source: "static-fallback" });
    return NextResponse.json({ data: result.data.map(adaptWebsiteContent), meta: result.meta, total: result.meta?.total, source: "backend" });
  } catch (error) {
    return NextResponse.json({ data: news, total: news.length, source: "static-fallback" });
  }
}
