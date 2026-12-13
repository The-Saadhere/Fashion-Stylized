import type { Metadata } from "next"
import OrderDetailContent from "./OrderDetailContent"
import { NOINDEX_ROBOTS } from "@/lib/seo"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Order Details | Fashion Stylized",
  description:
    "View your order details, status, and shipping information at Fashion Stylized.",
  robots: NOINDEX_ROBOTS,
  openGraph: {
    title: "Order Details | Fashion Stylized",
    description:
      "View your order details at Fashion Stylized.",
    type: "website",
  },
}

export default function Page() {
  return <OrderDetailContent />
}