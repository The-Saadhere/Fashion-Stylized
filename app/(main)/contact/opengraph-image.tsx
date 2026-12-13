import { buildCategoryOgImage } from "@/lib/og-image";

export const alt = "Contact Us | Fashion Stylized";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 3600;

export default async function Image() {
  return buildCategoryOgImage({
    badge: "Customer Care · Fashion Stylized",
    title: "We Are Here To Help",
    subtitle:
      "Reach Fashion Stylized via WhatsApp, email, or visit us in Karachi for order support and styling inquiries.",
    visualAsset: "home.jpg",
    highlights: ["WhatsApp Support", "Karachi, Pakistan", "Fast Response"],
  });
}
