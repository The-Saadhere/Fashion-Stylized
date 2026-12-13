import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono,Inter,Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "./context/AuthProvider";
import { GoogleAnalytics } from '@next/third-parties/google';
import {Suspense} from "react";
import TikTokPixel from "./components/TikTokPixel";
import Script from "next/script";
import { SITE_NAME, SITE_URL, SOCIAL_LINKS } from "@/lib/seo";



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"]

})


const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"]
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: "Fashion Stylized | Premium Wallets, Watches & Glasses in Pakistan",
    template: "%s",
  },
  description:
    "Fashion Stylized offers premium wallets, watches, and glasses in Pakistan. Explore stylish accessories for men and women, featuring modern designs, quality craftsmanship, and timeless elegance.",
  category: "fashion",
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,

  keywords: [
    "Fashion Stylized",
    "wallets in Pakistan",
    "watches in Pakistan",
    "glasses in Pakistan",
    "fashion accessories Pakistan",
    "premium accessories",
    "men accessories",
    "women accessories",
    "online shopping Pakistan",
    "stylish accessories",
  ],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    title: "Fashion Stylized | Premium Wallets, Watches & Glasses in Pakistan",
    description:
      "Shop premium wallets, watches, and glasses in Pakistan. Discover stylish accessories designed for quality, comfort, and elegance.",
    type: "website",
    locale: "en_PK",
    url: SITE_URL,
    siteName: SITE_NAME,
  },

  twitter: {
    card: "summary_large_image",
    title: "Fashion Stylized | Premium Wallets, Watches & Glasses in Pakistan",
    description:
      "Explore premium wallets, watches, and glasses for men and women in Pakistan.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={` h-full antialiased  ${geistSans.variable} ${inter.variable} ${cormorantGaramond.variable} ${geistMono.variable}`}
    >
      <body className={`min-h-full flex flex-col ${inter.className}`}>
        
         <Suspense fallback={null}>
          <TikTokPixel />
        </Suspense>
        <AuthProvider>
          <GoogleAnalytics gaId="G-4TEVQNPBXP" />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@graph": [
                  {
                    "@type": "OnlineStore",
                    "@id": `${SITE_URL}/#organization`,
                    name: SITE_NAME,
                    url: SITE_URL,
                    logo: {
                      "@type": "ImageObject",
                      url: `${SITE_URL}/logo.png`,
                    },
                    image: `${SITE_URL}/opengraph-image`,
                    address: {
                      "@type": "PostalAddress",
                      addressLocality: "Karachi",
                      addressCountry: "PK",
                    },
                    contactPoint: {
                      "@type": "ContactPoint",
                      telephone: "+92-318-2942654",
                      contactType: "customer service",
                      email: "allauddinkamaluddin@gmail.com",
                      areaServed: "PK",
                      availableLanguage: ["English", "Urdu"],
                    },
                    sameAs: SOCIAL_LINKS,
                  },
                  {
                    "@type": "WebSite",
                    "@id": `${SITE_URL}/#website`,
                    url: SITE_URL,
                    name: SITE_NAME,
                    publisher: {
                      "@id": `${SITE_URL}/#organization`,
                    },
                  },
                ],
              }),
            }}
          />
          {children}
        </AuthProvider>
          <Script
          id="meta-pixel"
          strategy="beforeInteractive"
        >
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');

            fbq('init', '${process.env.NEXT_PUBLIC_META_PIXEL_ID}');
            fbq('track', 'PageView');
          `}</Script>
      </body>
    </html>
  );  
}
