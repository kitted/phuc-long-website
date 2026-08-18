export function adaptWebsiteContent(item: any, index = 0) {
  return {
    id: item.id || index + 1,
    slug: item.slug,
    title: item.title,
    time: item.publishedAt || item.createdAt || "",
    writer: "Phúc Long",
    views: 0,
    tag: item.hashtags || [],
    type: [String(item.type || "ARTICLE").toLowerCase()],
    origin: "Phúc Long",
    requiresCustomerVerification: Boolean(item.requiresCustomerVerification),
    banner: {
      image: item.coverImageUrl || "/logo.png",
      title: item.excerpt || item.title,
      description: item.excerpt ? [item.excerpt] : [],
    },
    contentHtml: item.contentHtml,
    content: [],
  };
}
