import { buildCategoryOgImage } from "@/lib/og-image";

export const alt = "Shop All Collections | Fashion Stylized";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 3600;

export default async function Image() {
  return buildCategoryOgImage({
    badge: "Collections · Fashion Stylized",
    title: "Shop All Signature Collections",
    subtitle:
      "Explore curated wallets, watches, and eyewear across all collections with Cash on Delivery across Pakistan.",
    visualAsset: "home.jpg",
  });
}
