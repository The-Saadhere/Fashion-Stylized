import { buildCategoryOgImage } from "@/lib/og-image";

export const alt = "All Products | Fashion Stylized Pakistan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 3600;

export default async function Image() {
  return buildCategoryOgImage({
    badge: "Catalog · Fashion Stylized",
    title: "Wallets, Watches & Designer Eyewear",
    subtitle:
      "Browse our complete collection of luxury accessories curated for modern style in Pakistan.",
    visualAsset: "home.jpg",
  });
}
