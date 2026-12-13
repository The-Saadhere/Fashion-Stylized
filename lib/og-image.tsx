/* eslint-disable @next/next/no-img-element */
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getCategorySummary } from "@/lib/products";

export const OG_SIZE = {
  width: 1200,
  height: 630,
};

export const OG_CONTENT_TYPE = "image/png";

const MIME_BY_EXT: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
};

/**
 * Reads a file from the local `public/` folder as a data URI for ImageResponse.
 */
export async function readPublicAssetDataUri(filename: string): Promise<string | null> {
  try {
    const ext = filename.split(".").pop()?.toLowerCase() || "";
    const mime = MIME_BY_EXT[ext];
    if (!mime) return null;

    const buffer = await readFile(join(process.cwd(), "public", filename));
    return `data:${mime};base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

interface BrandOgOptions {
  badge: string;
  title: string;
  subtitle: string;
  highlights?: string[];
  visualDataUri?: string | null;
  logoDataUri?: string | null;
}

/**
 * Renders a branded 1200x630 luxury editorial Open Graph image for store/category pages.
 */
export function renderBrandOgImage({
  badge,
  title,
  subtitle,
  highlights = ["Premium Quality", "Nationwide Delivery", "Cash on Delivery"],
  visualDataUri,
  logoDataUri,
}: BrandOgOptions): ImageResponse {
  const titleFontSize = title.length > 36 ? 48 : title.length > 24 ? 56 : 64;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#0a0a0a",
          color: "#f5f5f0",
          padding: "48px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Outer gold frame */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "stretch",
            border: "1px solid rgba(212, 175, 55, 0.35)",
            background:
              "radial-gradient(circle at 85% 20%, rgba(212, 175, 55, 0.14), rgba(20, 20, 20, 0.96) 55%)",
            padding: "44px",
            gap: "36px",
          }}
        >
          {/* Left editorial column */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              flex: 1,
            }}
          >
            {/* Brand header */}
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              {logoDataUri ? (
                <img
                  src={logoDataUri}
                  alt="Fashion Stylized"
                  width={52}
                  height={52}
                  style={{
                    borderRadius: "9999px",
                    border: "1px solid rgba(212, 175, 55, 0.5)",
                    objectFit: "cover",
                  }}
                />
              ) : null}
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: "0.22em",
                    color: "#d4af37",
                  }}
                >
                  FASHION STYLIZED
                </span>
                <span
                  style={{
                    fontSize: 13,
                    letterSpacing: "0.24em",
                    color: "#a0a0a0",
                    marginTop: "4px",
                  }}
                >
                  PAKISTAN LUXURY ACCESSORIES
                </span>
              </div>
            </div>

            {/* Main copy */}
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div
                style={{
                  display: "flex",
                  alignSelf: "flex-start",
                  padding: "6px 14px",
                  border: "1px solid rgba(212, 175, 55, 0.5)",
                  backgroundColor: "rgba(212, 175, 55, 0.1)",
                  color: "#d4af37",
                  fontSize: 14,
                  fontWeight: 600,
                  letterSpacing: "0.2em",
                }}
              >
                {badge.toUpperCase()}
              </div>

              <div
                style={{
                  fontSize: titleFontSize,
                  fontWeight: 700,
                  lineHeight: 1.08,
                  color: "#f5f5f0",
                  letterSpacing: "-0.01em",
                }}
              >
                {title}
              </div>

              <div
                style={{
                  fontSize: 22,
                  lineHeight: 1.4,
                  color: "#b8b8b0",
                  maxWidth: visualDataUri ? "600px" : "860px",
                }}
              >
                {subtitle}
              </div>
            </div>

            {/* Bottom bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderTop: "1px solid rgba(212, 175, 55, 0.22)",
                paddingTop: "20px",
              }}
            >
              <div style={{ display: "flex", gap: "18px", fontSize: 15, color: "#d4af37" }}>
                {highlights.slice(0, 3).map((item) => (
                  <span key={item} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    ✦ {item}
                  </span>
                ))}
              </div>
              <span style={{ fontSize: 15, color: "#a0a0a0", letterSpacing: "0.08em" }}>
                fashionstylized.store
              </span>
            </div>
          </div>

          {/* Right visual card (optional) */}
          {visualDataUri ? (
            <div
              style={{
                width: "340px",
                height: "100%",
                display: "flex",
                border: "1px solid rgba(212, 175, 55, 0.4)",
                backgroundColor: "#141414",
                padding: "10px",
              }}
            >
              <img
                src={visualDataUri}
                alt={title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
          ) : null}
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    }
  );
}

interface ProductOgOptions {
  title: string;
  category: string;
  price: number;
  discountPrice?: number | null;
  discountPercent?: number;
  avgRating?: number;
  reviewCount?: number;
  inStock: boolean;
  imageDataUri?: string | null;
  logoDataUri?: string | null;
}

/**
 * Renders a dynamic 1200x630 Open Graph card for an individual product.
 */
export function renderProductOgImage({
  title,
  category,
  price,
  discountPrice,
  discountPercent = 0,
  avgRating = 0,
  reviewCount = 0,
  inStock,
  imageDataUri,
  logoDataUri,
}: ProductOgOptions): ImageResponse {
  const hasDiscount = discountPrice != null && discountPrice > 0 && discountPrice < price;
  const effectivePrice = hasDiscount ? discountPrice : price;
  const titleFontSize = title.length > 42 ? 38 : title.length > 26 ? 46 : 54;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#0a0a0a",
          color: "#f5f5f0",
          padding: "42px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "stretch",
            border: "1px solid rgba(212, 175, 55, 0.35)",
            background:
              "radial-gradient(circle at 80% 30%, rgba(212, 175, 55, 0.14), rgba(20, 20, 20, 0.98) 60%)",
            padding: "40px",
            gap: "36px",
          }}
        >
          {/* Left details column */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              flex: 1,
            }}
          >
            {/* Brand + Category */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                {logoDataUri ? (
                  <img
                    src={logoDataUri}
                    alt="Fashion Stylized"
                    width={42}
                    height={42}
                    style={{
                      borderRadius: "9999px",
                      border: "1px solid rgba(212, 175, 55, 0.5)",
                      objectFit: "cover",
                    }}
                  />
                ) : null}
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    letterSpacing: "0.22em",
                    color: "#d4af37",
                  }}
                >
                  FASHION STYLIZED
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  padding: "6px 14px",
                  border: "1px solid rgba(212, 175, 55, 0.45)",
                  backgroundColor: "rgba(212, 175, 55, 0.1)",
                  color: "#d4af37",
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                }}
              >
                {category.toUpperCase()}
              </div>
            </div>

            {/* Product Title + Pricing + Rating */}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div
                style={{
                  fontSize: titleFontSize,
                  fontWeight: 700,
                  lineHeight: 1.12,
                  color: "#f5f5f0",
                }}
              >
                {title.length > 68 ? `${title.slice(0, 65)}...` : title}
              </div>

              {/* Price row */}
              <div style={{ display: "flex", alignItems: "baseline", gap: "18px" }}>
                <span
                  style={{
                    fontSize: 44,
                    fontWeight: 700,
                    color: "#d4af37",
                  }}
                >
                  Rs. {effectivePrice.toLocaleString("en-PK")}
                </span>

                {hasDiscount ? (
                  <span
                    style={{
                      fontSize: 26,
                      color: "#8f8f88",
                      textDecoration: "line-through",
                    }}
                  >
                    Rs. {price.toLocaleString("en-PK")}
                  </span>
                ) : null}

                {hasDiscount && discountPercent > 0 ? (
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      color: "#0a0a0a",
                      backgroundColor: "#d4af37",
                      padding: "6px 12px",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {discountPercent}% OFF
                  </span>
                ) : null}
              </div>

              {/* Rating & Stock row */}
              <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    color: inStock ? "#86efac" : "#fca5a5",
                    border: `1px solid ${inStock ? "rgba(134,239,172,0.35)" : "rgba(252,165,165,0.35)"}`,
                    padding: "6px 12px",
                  }}
                >
                  {inStock ? "IN STOCK · COD AVAILABLE" : "CURRENTLY OUT OF STOCK"}
                </span>

                {reviewCount > 0 ? (
                  <span style={{ fontSize: 18, color: "#f5f5f0" }}>
                    ★ {avgRating.toFixed(1)} ({reviewCount} {reviewCount === 1 ? "review" : "reviews"})
                  </span>
                ) : null}
              </div>
            </div>

            {/* Footer */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderTop: "1px solid rgba(212, 175, 55, 0.22)",
                paddingTop: "18px",
                fontSize: 15,
                color: "#a0a0a0",
              }}
            >
              <span>Nationwide Delivery Across Pakistan</span>
              <span style={{ color: "#d4af37", letterSpacing: "0.08em" }}>
                fashionstylized.store
              </span>
            </div>
          </div>

          {/* Right Product Image Frame */}
          <div
            style={{
              width: "420px",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(212, 175, 55, 0.45)",
              backgroundColor: "#141414",
              padding: "12px",
            }}
          >
            {imageDataUri ? (
              <img
                src={imageDataUri}
                alt={title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            ) : (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "12px",
                  color: "#d4af37",
                }}
              >
                <span style={{ fontSize: 64 }}>✦</span>
                <span style={{ fontSize: 18, letterSpacing: "0.24em" }}>
                  FASHION STYLIZED
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    }
  );
}

interface CategoryOgConfig {
  badge: string;
  title: string;
  subtitle: string;
  category?: string;
  visualAsset?: string;
  highlights?: string[];
}

/**
 * Generates a dynamic Open Graph image for store/category routes, enriching highlights
 * with live product counts and starting PKR prices when available.
 */
export async function buildCategoryOgImage({
  badge,
  title,
  subtitle,
  category,
  visualAsset = "home.jpg",
  highlights = ["Curated Designs", "Nationwide Shipping", "Cash on Delivery"],
}: CategoryOgConfig): Promise<ImageResponse> {
  const [summary, visualDataUri, logoDataUri] = await Promise.all([
    getCategorySummary(category),
    readPublicAssetDataUri(visualAsset),
    readPublicAssetDataUri("logo.png"),
  ]);

  const dynamicHighlights = [...highlights];
  if (summary.count > 0) {
    dynamicHighlights[0] = `${summary.count}+ Designs`;
  }
  if (summary.minPrice != null) {
    dynamicHighlights[1] = `From Rs. ${summary.minPrice.toLocaleString("en-PK")}`;
  }

  return renderBrandOgImage({
    badge,
    title,
    subtitle,
    highlights: dynamicHighlights,
    visualDataUri,
    logoDataUri,
  });
}
