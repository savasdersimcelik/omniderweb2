"use client";

import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import {
  MarqueeLogoScroller,
  type MarqueeLogo,
} from "@/components/ui/marquee-logo-scroller";
import {
  MARKETPLACE_LOGOS,
  type MarketplaceLogoId,
} from "./marketplaceLogos";

import "./marketplace-sections.css";
import "./marketplace-platforms-marquee.css";

const MARKETPLACE_MARQUEE: {
  id: MarketplaceLogoId;
  gradient: { from: string; via: string; to: string };
}[] = [
  {
    id: "trendyol",
    gradient: { from: "#FDBA74", via: "#F27A1A", to: "#C2410C" },
  },
  {
    id: "hepsiburada",
    gradient: { from: "#FDBA74", via: "#FF6000", to: "#C2410C" },
  },
  {
    id: "n11",
    gradient: { from: "#C4B5FD", via: "#5D3EBC", to: "#4C1D95" },
  },
  {
    id: "amazon",
    gradient: { from: "#FCD34D", via: "#F59E0B", to: "#232F3E" },
  },
  {
    id: "pazarama",
    gradient: { from: "#5EEAD4", via: "#0F766E", to: "#134E4A" },
  },
  {
    id: "pttavm",
    gradient: { from: "#FDA4AF", via: "#E11D48", to: "#9F1239" },
  },
  {
    id: "shopify",
    gradient: { from: "#6EE7B7", via: "#008060", to: "#065F46" },
  },
  {
    id: "ticimax",
    gradient: { from: "#FCD34D", via: "#B45309", to: "#78350F" },
  },
  {
    id: "etsy",
    gradient: { from: "#F9A8D4", via: "#F1641E", to: "#9A3412" },
  },
  {
    id: "ikas",
    gradient: { from: "#A5B4FC", via: "#4F46E5", to: "#312E81" },
  },
];

export function MarketplacePlatformsSection() {
  const t = useTranslations("MarketplaceProductPage.platforms");

  const logos: MarqueeLogo[] = MARKETPLACE_MARQUEE.map((item) => ({
    src: MARKETPLACE_LOGOS[item.id],
    alt: t(`names.${item.id}`),
    gradient: item.gradient,
  }));

  return (
    <section
      id="marketplace-platforms"
      className="mp-section marketplace-platforms-marquee border-t border-line"
      aria-labelledby="marketplace-platforms-title"
    >
      <Container className="section">
        <MarqueeLogoScroller
          headingId="marketplace-platforms-title"
          title={t("title")}
          description={t("subtitle")}
          logos={logos}
          speed="normal"
        />
      </Container>
    </section>
  );
}
