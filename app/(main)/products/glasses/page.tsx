import type { Metadata } from "next"
import GlassDetails from "./GlassDetails"
import { SITE_NAME, SITE_URL } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Stylish Glasses & Eyewear in Pakistan | Fashion Stylized",
  description:
    "Discover stylish glasses and premium eyewear in Pakistan at Fashion Stylized. Explore modern frames and fashionable designs for men and women.",

  keywords: [
    "glasses in Pakistan",
    "eyewear Pakistan",
    "fashion glasses Pakistan",
    "men glasses Pakistan",
    "women glasses Pakistan",
    "designer glasses",
    "premium eyewear",
    "stylish glasses",
    "modern frames",
    "Fashion Stylized glasses",
  ],

  alternates: {
    canonical: "/products/glasses",
  },

  openGraph: {
    title: "Stylish Glasses & Eyewear in Pakistan | Fashion Stylized",
    description:
      "Shop fashionable glasses and premium eyewear in Pakistan with modern designs and comfortable frames.",
    url: `${SITE_URL}/products/glasses`,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_PK",
  },

  twitter: {
    card: "summary_large_image",
    title: "Stylish Glasses & Eyewear in Pakistan | Fashion Stylized",
    description:
      "Shop fashionable glasses and premium eyewear in Pakistan at Fashion Stylized.",
  },
};

export default function Page() {
  return <GlassDetails />
}