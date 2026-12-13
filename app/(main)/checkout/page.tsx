// app/(auth)/reset-password/page.tsx
import type { Metadata } from "next"
import { Suspense } from "react"
import Checkout from "./Checkout" // ✅ move your component to separate file
import { NOINDEX_ROBOTS } from "@/lib/seo"


export const metadata: Metadata = {
  title: "Checkout | Fashion Stylized",
  description: "Complete your purchase at Fashion Stylized.",
  robots: NOINDEX_ROBOTS,
  openGraph: {
    title: "Checkout | Fashion Stylized",
    description: "Complete your purchase at Fashion Stylized.",
    type: "website",
  },
}
export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    }>
      <Checkout />
    </Suspense>
  )
}