import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://fashionstylized.store"
).replace(/\/$/, "");

export const SITE_NAME = "Fashion Stylized";
export const IMAGEKIT_ENDPOINT = "https://ik.imagekit.io/fashionstylized";

export const SOCIAL_LINKS = [
  "https://www.instagram.com/fashionstylizedstore?igsh=bWR5dXdwdmlhMjk4",
  "https://www.facebook.com/share/194wk4H5JX/?mibextid=wwXIfr",
  "https://www.tiktok.com/@fashionstylized.store?_r=1&_t=ZS-97cfBHxovnJ",
];

export const NOINDEX_ROBOTS: NonNullable<Metadata["robots"]> = {
  index: false,
  follow: false,
  googleBot: {
    index: false,
    follow: false,
  },
};

/**
 * Resolves a stored product or asset image path into an absolute URL.
 * Supports full HTTP(S) URLs, site-relative `/...` assets, and ImageKit relative paths.
 */
export function resolveImageUrl(src?: string | null): string {
  if (!src) return `${SITE_URL}/logo.png`;
  const trimmed = src.trim();
  if (!trimmed) return `${SITE_URL}/logo.png`;

  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }

  if (trimmed.startsWith("/")) {
    return `${SITE_URL}${trimmed}`;
  }

  return `${IMAGEKIT_ENDPOINT}/${trimmed}`;
}

/**
 * Returns an ImageKit-transformed PNG URL when hosted on ik.imagekit.io
 * so Satori/ImageResponse never receives unsupported WebP/AVIF bytes.
 */
export function resolveOgFetchableImageUrl(src?: string | null): string {
  const resolved = resolveImageUrl(src);
  try {
    const url = new URL(resolved);
    if (url.hostname === "ik.imagekit.io") {
      url.searchParams.set("tr", "f-png,w-720,h-720,c-at_max");
      return url.toString();
    }
    return resolved;
  } catch {
    return resolved;
  }
}

const SUPPORTED_OG_MIME_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/gif",
]);

/**
 * Fetches a remote image with a short timeout and converts supported formats
 * into a base64 data URI for reliable Satori rendering.
 */
export async function fetchImageAsDataUri(url: string): Promise<string | null> {
  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(4000),
      next: { revalidate: 3600 },
    });
    if (!response.ok) return null;

    const rawMime = response.headers.get("content-type")?.split(";")[0].trim().toLowerCase() || "";
    if (!SUPPORTED_OG_MIME_TYPES.has(rawMime)) {
      return null;
    }

    const arrayBuffer = await response.arrayBuffer();
    if (arrayBuffer.byteLength === 0 || arrayBuffer.byteLength > 4 * 1024 * 1024) {
      return null;
    }

    const base64 = Buffer.from(arrayBuffer).toString("base64");
    const normalizedMime = rawMime === "image/jpg" ? "image/jpeg" : rawMime;
    return `data:${normalizedMime};base64,${base64}`;
  } catch {
    return null;
  }
}
