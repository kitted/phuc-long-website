import { NextResponse } from "next/server";
import { backendError, backendRequest } from "@/app/lib/backend";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const query = searchParams.get("q")?.trim().toLowerCase();
  const slug = searchParams.get("slug");

  try {
    const categoriesResult = await backendRequest("/public/website/categories");
    const backendCategory = category
      ? categoriesResult.data.find((item: any) => {
          return item.slug === category || String(item.id || item._id) === category;
        })
      : null;
    const params = new URLSearchParams();
    if (backendCategory) params.set("categoryId", String(backendCategory.id || backendCategory._id));
    if (query) params.set("search", query);
    params.set("page", searchParams.get("page") || "1");
    params.set("limit", searchParams.get("limit") || "100");
    const result = slug
      ? { data: [(await backendRequest(`/public/website/products/${encodeURIComponent(slug)}`)).data], meta: { page: 1, limit: 1, total: 1, totalPages: 1 } }
      : await backendRequest(`/public/website/products?${params}`);
    let data = result.data.map((item: any) => {
      const backendCategoryRow = categoriesResult.data.find((entry: any) => String(entry.id || entry._id) === String(item.categoryId));
      return {
        id: String(item.id || item._id),
        categoryId: String(item.categoryId || ""),
        categoryName: backendCategoryRow?.name || "",
        categorySlug: backendCategoryRow?.slug || "san-pham",
        code: item.code,
        barcode: item.barcode,
        name: item.name,
        title: item.name,
        unit: item.unit,
        price: Number(item.sellPrice) || 0,
        priceLabel: `${Number(item.sellPrice || 0).toLocaleString("vi-VN")}₫`,
        image: item.imageUrls?.[0] || "/logo.png",
        gallery: item.imageUrls || [],
        shortDescription: item.shortDescription || `Sản phẩm ${item.name} chính hãng tại Phúc Long.`,
        description: item.descriptionHtml || "",
        specs: {},
        tags: [],
        stockLabel: "Liên hệ xác nhận",
        url: `${backendCategoryRow?.slug || "san-pham"}/${item.slug || String(item.id || item._id)}`,
        slug: item.slug || String(item.id || item._id),
        status: "active",
      };
    });
    if (slug) data = data.filter((item: any) => item.slug === slug || item.url === slug || item.id === slug);
    return NextResponse.json({ data, meta: result.meta, total: result.meta?.total ?? data.length, source: "backend" });
  } catch (error) {
    const detail = backendError(error);
    return NextResponse.json(
      { data: [], total: 0, source: "backend", message: detail.message },
      { status: detail.status }
    );
  }
}
