import type { Metadata } from "next"
import AboutPage from "./AboutDetails"
import { SITE_NAME, SITE_URL } from "@/lib/seo"

export const metadata: Metadata = {
  title: "About Fashion Stylized | Premium Fashion Store in Pakistan",
  description:
    "Learn about Fashion Stylized, Pakistan's premium fashion destination for curated apparel, accessories, and lifestyle essentials. Discover our story, values, and commitment to style.",

  keywords: [
    "Fashion Stylized about",
    "about Fashion Stylized",
    "fashion store Pakistan",
    "premium fashion Pakistan",
    "online fashion brand",
    "fashion story",
    "fashion values",
    "style destination Pakistan",
    "fashion lifestyle",
  ],

  alternates: {
    canonical: "/about",
  },

  openGraph: {
    title: "About Fashion Stylized | Premium Fashion Store in Pakistan",
    description:
      "Discover Fashion Stylized's story, mission, and curated fashion experience for modern shoppers across Pakistan.",
    url: `${SITE_URL}/about`,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_PK",
  },

  twitter: {
    card: "summary_large_image",
    title: "About Fashion Stylized | Premium Fashion Store in Pakistan",
    description:
      "Discover Fashion Stylized's story, mission, and curated fashion experience across Pakistan.",
  },
};

export default function Page() {
  return <AboutPage />
}