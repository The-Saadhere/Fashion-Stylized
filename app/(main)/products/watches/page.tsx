import type { Metadata } from "next"
import WatchDetails from "./WatchDetails"
import { SITE_NAME, SITE_URL } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Premium Watches in Pakistan | Fashion Stylized",
  description:
    "Shop premium watches in Pakistan at Fashion Stylized. Discover stylish watches for men and women with modern designs, quality craftsmanship, and timeless elegance.",

  keywords: [
    "watches in Pakistan",
    "men watches Pakistan",
    "women watches Pakistan",
    "luxury watches Pakistan",
    "fashion watches Pakistan",
    "premium watches",
    "stylish watches",
    "wrist watches",
    "online watches Pakistan",
    "Fashion Stylized watches",
  ],

  alternates: {
    canonical: "/products/watches",
  },

  openGraph: {
    title: "Premium Watches in Pakistan | Fashion Stylized",
    description:
      "Explore premium watches for men and women in Pakistan. Find stylish and elegant timepieces at Fashion Stylized.",
    url: `${SITE_URL}/products/watches`,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_PK",
  },

  twitter: {
    card: "summary_large_image",
    title: "Premium Watches in Pakistan | Fashion Stylized",
    description:
      "Explore premium watches for men and women in Pakistan at Fashion Stylized.",
  },
};

export default function Page() {
  return <WatchDetails />
}