import { buildCategoryOgImage } from "@/lib/og-image";

export const alt = "About Fashion Stylized | Premium Fashion Store in Pakistan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 3600;

export default async function Image() {
  return buildCategoryOgImage({
    badge: "Our Story · Fashion Stylized",
    title: "Craftsmanship & Timeless Style",
    subtitle:
      "Learn about Fashion Stylized — Pakistan's destination for refined wallets, watches, and eyewear.",
    visualAsset: "home.jpg",
    highlights: ["Karachi, Pakistan", "Curated Quality", "Trusted Service"],
  });
}
