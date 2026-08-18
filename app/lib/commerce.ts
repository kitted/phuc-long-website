export type CustomerType = "existing" | "new";

export type ApiProduct = {
  id: string;
  categoryId: string;
  categorySlug: string;
  categoryName: string;
  name: string;
  title: string;
  slug: string;
  url: string;
  image: string;
  gallery: string[];
  shortDescription: string;
  description: string;
  specs: Record<string, string>;
  tags: string[];
  stockLabel: string;
  price: number | null;
  priceLabel: string;
  status: "active" | "inactive";
};

export type CartItem = {
  productId: string;
  name: string;
  slug: string;
  image: string;
  quantity: number;
  unitPrice: number | null;
  priceLabel: string;
};

export type ExistingCustomer = {
  id: string;
  code: string;
  name: string;
  phone: string;
  address: string;
  points: number;
  tier: string;
};

export function isMongoObjectId(value: unknown): value is string {
  return typeof value === "string" && /^[a-f\d]{24}$/i.test(value);
}

export const mockCustomers: ExistingCustomer[] = [
  {
    id: "1",
    code: "PL0001",
    name: "Cửa hàng Minh Phát",
    phone: "0901234567",
    address: "Ninh Kiều, Cần Thơ",
    points: 1250,
    tier: "Đại lý thân thiết",
  },
  {
    id: "2",
    code: "PL0002",
    name: "Tiệm xe Thành Công",
    phone: "0912345678",
    address: "Bình Thủy, Cần Thơ",
    points: 680,
    tier: "Khách hàng thân thiết",
  },
];

export function parseProductPrice(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value !== "string" || /liên hệ/i.test(value)) return null;
  const amount = Number(value.replace(/[^0-9]/g, ""));
  return amount > 0 ? amount : null;
}

export function normalizeProduct(category: any, product: any): ApiProduct {
  const price = parseProductPrice(product.discountPrice || product.price);
  return {
    id: String(product.id),
    categoryId: String(category.id),
    categorySlug: category.url,
    categoryName: category.title || category.name,
    name: product.name || product.title,
    title: product.title || product.name,
    slug: String(product.url || "").split("/").pop() || String(product.id),
    url: product.url,
    image: product.image || "",
    gallery: Array.isArray(product.gallery) ? product.gallery : [],
    shortDescription: product.shortDescription || "",
    description: product.description || "",
    specs: product.specs || {},
    tags: Array.isArray(product.tags) ? product.tags : [],
    stockLabel: product.stock || "Liên hệ kiểm tra tồn kho",
    price,
    priceLabel: price ? `${price.toLocaleString("vi-VN")}₫` : "Liên hệ báo giá",
    status: "active",
  };
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value);
}
