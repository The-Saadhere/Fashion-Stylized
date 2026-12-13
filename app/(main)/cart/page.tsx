import type { Metadata } from "next"
import CartPage from "./CartPage"
import { NOINDEX_ROBOTS } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Cart | Fashion Stylized",
  description: "View and manage items in your shopping cart at Fashion Stylized.",
  robots: NOINDEX_ROBOTS,
  openGraph: {
    title: "Cart | Fashion Stylized",
    description: "View and manage items in your shopping cart at Fashion Stylized.",
    type: "website",
  },
}

export default function Page() {
  return <CartPage />
}