import type { Metadata } from "next";
import HeroSection from "../components/HeroSection";
import CategorySection from "../components/CategorySection";
import NewArrival from "../components/NewArrival";
import StorySection from "../components/StorySection";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Fashion Stylized | Premium Wallets, Watches & Glasses in Pakistan",
  description:
    "Shop premium wallets, watches, and glasses in Pakistan at Fashion Stylized. Discover stylish accessories, modern designs, and quality craftsmanship.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Fashion Stylized | Premium Wallets, Watches & Glasses in Pakistan",
    description:
      "Shop premium wallets, watches, and glasses in Pakistan at Fashion Stylized.",
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_PK",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fashion Stylized | Premium Wallets, Watches & Glasses in Pakistan",
    description:
      "Shop premium wallets, watches, and glasses in Pakistan at Fashion Stylized.",
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <NewArrival />
      <StorySection />
    </>
  );
}
