import { productsList } from "@/app/data/listProducts";
import { normalizeProduct } from "./commerce";

export const apiCategories = productsList.map((category: any) => ({
  id: Number(category.id),
  name: category.title || category.name,
  title: category.title || category.name,
  slug: category.url,
  url: category.url,
  description: category.description || "",
  image: category.image || "",
  status: "active" as const,
}));

export const apiProducts = productsList.flatMap((category: any) =>
  (category.products || []).map((product: any) =>
    normalizeProduct(category, product)
  )
);
