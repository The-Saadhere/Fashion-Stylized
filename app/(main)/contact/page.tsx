import type { Metadata } from "next"
import ContactContent from "./ContactContent"
import { SITE_NAME, SITE_URL } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Contact Us | Fashion Stylized",
  description:
    "Get in touch with Fashion Stylized. Reach us via email, WhatsApp, or visit our store in Karachi, Pakistan. We're here to help with your orders and inquiries.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | Fashion Stylized",
    description:
      "Get in touch with Fashion Stylized. Contact us via email, WhatsApp, or visit our store.",
    url: `${SITE_URL}/contact`,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_PK",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Fashion Stylized",
    description:
      "Get in touch with Fashion Stylized via email, WhatsApp, or visit our store in Karachi, Pakistan.",
  },
}

export default function Page() {
  return <ContactContent />
}