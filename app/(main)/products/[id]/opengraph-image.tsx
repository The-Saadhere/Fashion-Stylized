import {
  readPublicAssetDataUri,
  renderBrandOgImage,
  renderProductOgImage,
} from "@/lib/og-image";
import { getProductById } from "@/lib/products";
import { getProductDiscountPercent } from "@/lib/product-pricing";
import { fetchImageAsDataUri, resolveOgFetchableImageUrl } from "@/lib/seo";

export const alt = "Product Preview | Fashion Stylized";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 300;

type Props = {
  params: Promise<{ id: string }>;
};

export default async function Image({ params }: Props) {
  const { id } = await params;
  const [product, logoDataUri] = await Promise.all([
    getProductById(id),
    readPublicAssetDataUri("logo.png"),
  ]);

  if (!product) {
    const fallbackVisual = await readPublicAssetDataUri("home.jpg");
    return renderBrandOgImage({
      badge: "Fashion Stylized",
      title: "Premium Accessories in Pakistan",
      subtitle: "Explore curated wallets, watches, and eyewear crafted for everyday elegance.",
      visualDataUri: fallbackVisual,
      logoDataUri,
    });
  }

  const primaryImage = product.images?.[0];
  const imageDataUri = primaryImage
    ? await fetchImageAsDataUri(resolveOgFetchableImageUrl(primaryImage))
    : null;

  return renderProductOgImage({
    title: product.title,
    category: product.category || "Accessories",
    price: product.price,
    discountPrice: product.discountPrice,
    discountPercent: getProductDiscountPercent(product),
    avgRating: product.avgRating ?? 0,
    reviewCount: product.reviewCount ?? 0,
    inStock: product.stock > 0,
    imageDataUri,
    logoDataUri,
  });
}
