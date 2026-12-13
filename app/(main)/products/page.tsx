import type { Metadata } from "next"
import ProductPages from "./ProductPage"
import { SITE_NAME, SITE_URL } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Premium Wallets, Watches & Glasses in Pakistan | Fashion Stylized",
  description:
    "Shop premium wallets, watches, and glasses in Pakistan at Fashion Stylized. Discover stylish accessories, modern designs, and quality craftsmanship for men and women.",

  keywords: [
    "wallets in Pakistan",
    "watches in Pakistan",
    "glasses in Pakistan",
    "fashion accessories Pakistan",
    "men wallets Pakistan",
    "women wallets Pakistan",
    "luxury watches Pakistan",
    "eyewear Pakistan",
    "online shopping Pakistan",
    "Fashion Stylized Pakistan",
  ],

  alternates: {
    canonical: "/products",
  },

  openGraph: {
    title: "Premium Wallets, Watches & Glasses in Pakistan | Fashion Stylized",
    description:
      "Explore premium wallets, watches, and glasses for men and women in Pakistan. Shop stylish accessories at Fashion Stylized.",
    url: `${SITE_URL}/products`,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_PK",
  },

  twitter: {
    card: "summary_large_image",
    title: "Premium Wallets, Watches & Glasses in Pakistan | Fashion Stylized",
    description:
      "Explore premium wallets, watches, and glasses for men and women in Pakistan.",
  },
};

export default function Page() {
  return <ProductPages />
}