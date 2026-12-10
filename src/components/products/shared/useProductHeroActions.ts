"use client";

import type { MouseEvent } from "react";
import { useTranslations } from "next-intl";
import { ctaActionMarkers } from "@/components/cta";
import { useDemoModal } from "@/components/demo";
import type { FluxPayLink } from "@/components/ui/fluxpay";

type ProductHeroActionsOptions = {
  /** Analytics placement slug, e.g. `hero-marketplace`. */
  placement: string;
  /** Demo modal source id, e.g. `marketplace-hero`. */
  demoSource: string;
};

/**
 * Shared product-hero FluxPay CTAs: demo (primary) + register (secondary).
 * Labels always come from `ProductHero` i18n — not per-page copy.
 */
export function useProductHeroActions({
  placement,
  demoSource,
}: ProductHeroActionsOptions): {
  primaryAction: FluxPayLink;
  secondaryAction: FluxPayLink;
} {
  const t = useTranslations("ProductHero");
  const { openDemo } = useDemoModal();

  return {
    primaryAction: {
      label: t("ctaPrimary"),
      href: "#demo",
      ...ctaActionMarkers("demo", placement),
      onClick: (event: MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        openDemo(demoSource);
      },
    },
    secondaryAction: {
      label: t("ctaSecondary"),
      href: "/register",
      ...ctaActionMarkers("register", placement),
    },
  };
}
