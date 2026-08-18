import { NextResponse } from "next/server";
import { backendError, backendRequest } from "@/app/lib/backend";
import { news } from "@/app/data/news";
import { technique } from "@/app/data/technique";
import { techniqueV2 } from "@/app/data/techniqueV2";
import { slugify } from "@/app/lib/slugify";

function legacyContent(slug: string) {
  const item: any = [...news, ...techniqueV2, ...technique].find((entry: any) => slugify(entry.title) === slug);
  if (!item) return null;
  const html = (item.content || []).map((section: any) => {
    if (section.title) return `<h2>${section.title}</h2>`;
    if (section.text) return `<p>${section.text}</p>`;
    if (section.image?.img) return `<figure><img src="${section.image.img}" alt="${section.image.title || ""}"/><figcaption>${section.image.title || ""}</figcaption></figure>`;
    return "";
  }).join("");
  return { id: String(item.id), title: item.title, slug, type: news.includes(item) ? "NEWS" : "TECHNICAL", excerpt: item.banner?.description?.[0] || item.banner?.title, contentHtml: html, coverImageUrl: item.banner?.image, hashtags: item.tag || [], requiresCustomerVerification: false, publishedAt: item.time };
}

export async function GET(_: Request, { params }: { params: { slug: string } }) {
  try {
    return NextResponse.json(await backendRequest(`/public/website/contents/${encodeURIComponent(params.slug)}`));
  } catch (error) {
    const fallback = legacyContent(params.slug);
    if (fallback) return NextResponse.json({ data: fallback, source: "static-fallback" });
    const detail = backendError(error);
    return NextResponse.json({ message: detail.message }, { status: detail.status });
  }
}

export async function POST(request: Request, { params }: { params: { slug: string } }) {
  try {
    const body = await request.json();
    return NextResponse.json(await backendRequest(`/public/website/contents/${encodeURIComponent(params.slug)}/access`, { method: "POST", body: JSON.stringify(body) }));
  } catch (error) {
    const detail = backendError(error);
    return NextResponse.json({ message: detail.message }, { status: detail.status });
  }
}
