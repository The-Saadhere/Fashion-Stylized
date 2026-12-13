import { buildCategoryOgImage } from "@/lib/og-image";

export const alt = "Stylish Glasses & Eyewear in Pakistan | Fashion Stylized";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 3600;

export default async function Image() {
  return buildCategoryOgImage({
    badge: "Category · Eyewear",
    title: "Stylish Glasses & Eyewear",
    subtitle:
      "Modern frames and signature eyewear crafted for comfort, clarity, and everyday confidence.",
    category: "glasses",
    visualAsset: "glass.jpg",
  });
}
