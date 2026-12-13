import type { Metadata } from "next"
import ProfileContent from "./ProfileContent"
import { NOINDEX_ROBOTS } from "@/lib/seo"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "My Profile | Fashion Stylized",
  description:
    "Manage your Fashion Stylized account, update your profile, view your wishlist and orders.",
  robots: NOINDEX_ROBOTS,
  openGraph: {
    title: "My Profile | Fashion Stylized",
    description:
      "Manage your Fashion Stylized account settings.",
    type: "website",
  },
}

export default function Page() {
  return <ProfileContent />
}