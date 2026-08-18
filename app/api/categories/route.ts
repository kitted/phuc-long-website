import { NextResponse } from "next/server";
import { backendError, backendRequest } from "@/app/lib/backend";

export async function GET() {
  try {
    const result = await backendRequest("/public/website/categories");
    const data = result.data.map((item: any) => {
      return {
        id: String(item.id || item._id),
        name: item.name,
        title: item.name,
        slug: item.slug,
        url: item.slug,
        image: item.imageUrl || "",
        imageUrl: item.imageUrl || "",
        description: item.description || "",
        status: "active",
      };
    });
    return NextResponse.json({ data, total: data.length, source: "backend" });
  } catch (error) {
    const detail = backendError(error);
    return NextResponse.json(
      { data: [], total: 0, source: "backend", message: detail.message },
      { status: detail.status }
    );
  }
}
