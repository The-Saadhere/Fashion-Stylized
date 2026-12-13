import { buildCategoryOgImage } from "@/lib/og-image";

export const alt = "Premium Watches in Pakistan | Fashion Stylized";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 3600;

export default async function Image() {
  return buildCategoryOgImage({
    badge: "Category · Timepieces",
    title: "Premium Watches in Pakistan",
    subtitle:
      "Refined wristwatches for men and women — engineered with timeless aesthetics and lasting craftsmanship.",
    category: "watches",
    visualAsset: "watchHome.jpg",
  });
}
