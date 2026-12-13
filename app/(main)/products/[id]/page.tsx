import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetail from "./ProductDetail";
import { getProductById } from "@/lib/products";
import { getProductPrice } from "@/lib/product-pricing";
import { resolveImageUrl, SITE_NAME, SITE_URL } from "@/lib/seo";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return {
      title: "Product Not Found | Fashion Stylized",
      description:
        "The requested product could not be found. Browse our premium wallets, watches, and glasses in Pakistan.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const effectivePrice = getProductPrice(product);
  const rawDescription = product.description?.trim() || "";
  const description =
    rawDescription.length > 155
      ? `${rawDescription.slice(0, 152)}...`
      : rawDescription ||
        `Buy ${product.title} for Rs. ${effectivePrice.toLocaleString("en-PK")} at Fashion Stylized Pakistan.`;
  const canonicalPath = `/products/${product._id}`;

  return {
    title: `${product.title} | Fashion Stylized`,
    description,
    keywords: [
      product.title,
      product.category,
      `${product.category} in Pakistan`,
      "premium accessories Pakistan",
      SITE_NAME,
    ],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${product.title} — Rs. ${effectivePrice.toLocaleString("en-PK")}`,
      description,
      url: `${SITE_URL}${canonicalPath}`,
      siteName: SITE_NAME,
      locale: "en_PK",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.title} — Rs. ${effectivePrice.toLocaleString("en-PK")}`,
      description,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  const effectivePrice = getProductPrice(product);
  const productUrl = `${SITE_URL}/products/${product._id}`;
  const productImages = (product.images || []).map((img) => resolveImageUrl(img));
  const categorySlug = product.category.toLowerCase();

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: productImages.length > 0 ? productImages : [`${SITE_URL}/logo.png`],
    sku: product._id,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "PKR",
      price: effectivePrice,
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: SITE_NAME,
      },
    },
    ...(product.reviewCount && product.reviewCount > 0 && product.avgRating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: product.avgRating,
            reviewCount: product.reviewCount,
          },
        }
      : {}),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${SITE_URL}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.category,
        item: `${SITE_URL}/products/${categorySlug}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: product.title,
        item: productUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([productJsonLd, breadcrumbJsonLd]),
        }}
      />
      <ProductDetail initialProduct={product} />
    </>
  );
}
