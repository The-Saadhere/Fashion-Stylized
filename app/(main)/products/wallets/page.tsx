import type { Metadata } from "next"
import WalletDetails from "./WalletDetails"
import { SITE_NAME, SITE_URL } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Premium Wallets in Pakistan | Fashion Stylized",
  description:
    "Shop premium wallets in Pakistan at Fashion Stylized. Explore stylish wallets for men and women crafted with quality materials and modern designs.",

  keywords: [
    "wallets in Pakistan",
    "men wallets Pakistan",
    "women wallets Pakistan",
    "leather wallets Pakistan",
    "premium wallets",
    "fashion wallets",
    "designer wallets",
    "card holder wallets",
    "online wallets Pakistan",
    "Fashion Stylized wallets",
  ],

  alternates: {
    canonical: "/products/wallets",
  },

  openGraph: {
    title: "Premium Wallets in Pakistan | Fashion Stylized",
    description:
      "Discover premium wallets for men and women in Pakistan. Shop stylish and durable wallets at Fashion Stylized.",
    url: `${SITE_URL}/products/wallets`,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_PK",
  },

  twitter: {
    card: "summary_large_image",
    title: "Premium Wallets in Pakistan | Fashion Stylized",
    description:
      "Discover premium wallets for men and women in Pakistan at Fashion Stylized.",
  },
};

export default function Page() {
  return <WalletDetails />
}