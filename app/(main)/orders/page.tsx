import type { Metadata } from "next"
import OrdersContent from "./OrdersContent"
import { NOINDEX_ROBOTS } from "@/lib/seo"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "My Orders | Fashion Stylized",
  description:
    "View and track all your orders at Fashion Stylized. Check order status, delivery updates, and order history.",
  robots: NOINDEX_ROBOTS,
  openGraph: {
    title: "My Orders | Fashion Stylized",
    description:
      "View and track your orders at Fashion Stylized.",
    type: "website",
  },
}

export default function Page() {
  return <OrdersContent />
}