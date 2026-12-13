import type { Metadata } from "next"
import CollectionPages from "./CollectionDetails"
import { SITE_NAME, SITE_URL } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Shop All Collections | Fashion Stylized",
  description:
    "Browse all collections at Fashion Stylized — premium wallets, watches, and glasses in Pakistan. Filter by category to find your perfect accessory.",

  keywords: [
    "collections",
    "shop all",
    "wallets in Pakistan",
    "watches in Pakistan",
    "glasses in Pakistan",
    "fashion accessories Pakistan",
    "men accessories",
    "women accessories",
    "online shopping Pakistan",
    "Fashion Stylized",
  ],

  alternates: {
    canonical: "/products/collections",
  },

  openGraph: {
    title: "Shop All Collections | Fashion Stylized",
    description:
      "Browse all collections of premium wallets, watches, and glasses at Fashion Stylized.",
    url: `${SITE_URL}/products/collections`,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_PK",
  },

  twitter: {
    card: "summary_large_image",
    title: "Shop All Collections | Fashion Stylized",
    description:
      "Browse all collections of premium wallets, watches, and glasses at Fashion Stylized.",
  },
};

export default function Page() {
  return <CollectionPages />
}