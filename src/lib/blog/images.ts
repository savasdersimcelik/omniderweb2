import type { BlogImage } from "./types";

const FALLBACK_URL = "/logo-horizontal.png";
const FALLBACK_ALT = "Omnider Blog";

type FeaturedImageDoc = {
  url?: unknown;
  alt?: unknown;
} | null;

export function resolveFeaturedImage(
  featuredImage: FeaturedImageDoc,
  altFallback?: string | null,
): BlogImage {
  const url =
    featuredImage &&
    typeof featuredImage.url === "string" &&
    featuredImage.url.trim()
      ? featuredImage.url.trim()
      : FALLBACK_URL;

  const altFromImage =
    featuredImage &&
    typeof featuredImage.alt === "string" &&
    featuredImage.alt.trim()
      ? featuredImage.alt.trim()
      : null;

  const alt =
    (altFallback && altFallback.trim()) || altFromImage || FALLBACK_ALT;

  return { url, alt };
}
