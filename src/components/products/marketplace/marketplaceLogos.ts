/** Public marketplace / storefront logos under `/logos/marketplace` (transparent PNG). */

export const MARKETPLACE_LOGOS = {
  amazon: "/logos/marketplace/amazon.png",
  etsy: "/logos/marketplace/etsy.png",
  hepsiburada: "/logos/marketplace/hepsiburada.png",
  ikas: "/logos/marketplace/ikas.png",
  n11: "/logos/marketplace/n11.png",
  pazarama: "/logos/marketplace/pazarama.png",
  pttavm: "/logos/marketplace/pttavm.png",
  shopify: "/logos/marketplace/shopify.png",
  ticimax: "/logos/marketplace/ticimax.png",
  trendyol: "/logos/marketplace/trendyol.png",
} as const;

export type MarketplaceLogoId = keyof typeof MARKETPLACE_LOGOS;

export function marketplaceLogoSrc(id: MarketplaceLogoId): string {
  return MARKETPLACE_LOGOS[id];
}
