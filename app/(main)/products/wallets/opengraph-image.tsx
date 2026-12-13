import { buildCategoryOgImage } from "@/lib/og-image";

export const alt = "Premium Wallets in Pakistan | Fashion Stylized";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 3600;

export default async function Image() {
  return buildCategoryOgImage({
    badge: "Category · Leather Goods",
    title: "Premium Wallets in Pakistan",
    subtitle:
      "Minimalist card holders and classic leather wallets crafted with durability and refined texture.",
    category: "wallets",
    visualAsset: "home.jpg",
  });
}
