import { NextResponse } from "next/server";
import { techniqueV2 } from "@/app/data/techniqueV2";
import { technique } from "@/app/data/technique";
import { backendRequest } from "@/app/lib/backend";
import { adaptWebsiteContent } from "@/app/lib/contentAdapter";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  try {
    const query = new URLSearchParams({ type: "TECHNICAL", page: searchParams.get("page") || "1", limit: searchParams.get("limit") || "100" });
    if (searchParams.get("search")) query.set("search", searchParams.get("search")!);
    const result = await backendRequest(`/public/website/contents?${query}`);
    if (!result.data?.length) {
      const data = [...techniqueV2, ...technique];
      return NextResponse.json({ data, total: data.length, source: "static-fallback" });
    }
    return NextResponse.json({ data: result.data.map(adaptWebsiteContent), meta: result.meta, total: result.meta?.total, source: "backend" });
  } catch (error) {
    const data = [...techniqueV2, ...technique];
    return NextResponse.json({ data, total: data.length, source: "static-fallback" });
  }
}
