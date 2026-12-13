import { buildCategoryOgImage } from "@/lib/og-image";

export const alt = "Fashion Stylized — Premium Wallets, Watches & Glasses in Pakistan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 3600;

export default async function Image() {
  return buildCategoryOgImage({
    badge: "Luxury Accessories · Pakistan",
    title: "Timeless Wallets, Watches & Eyewear",
    subtitle:
      "Modern craftsmanship and refined accessories designed to last. Delivered nationwide across Pakistan with Cash on Delivery.",
    visualAsset: "home.jpg",
    highlights: ["Curated Collection", "Cash on Delivery", "7-Day Returns"],
  });
}
