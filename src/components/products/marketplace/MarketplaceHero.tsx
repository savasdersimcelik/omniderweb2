"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { BotIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { BlurFade } from "@/components/ui/blur-fade";
import { ProductHeroFrame } from "@/components/products/shared/ProductHeroFrame";
import { useProductHeroActions } from "@/components/products/shared/useProductHeroActions";
import { Badge } from "@/components/reui/badge";
import FluxPay, { type FluxPayStat } from "@/components/ui/fluxpay";
import { cn } from "@/lib/utils";
import { marketplaceLogoSrc } from "./marketplaceLogos";

import "./marketplace-hero.css";

const ORDERS = ["trendyol", "hepsiburada", "shopify"] as const;

const ORDER_META = {
  trendyol: { statusVariant: "warning-light" },
  hepsiburada: { statusVariant: "info-light" },
  shopify: { statusVariant: "success-light" },
} as const;

type OrderId = (typeof ORDERS)[number];

function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduce(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  return reduce;
}

function LiveOrders() {
  const t = useTranslations("MarketplaceProductPage.hero");
  const reduce = usePrefersReducedMotion();
  const [orderIndex, setOrderIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const timer = window.setInterval(() => {
      setSeen(true);
      setOrderIndex((current) => (current + 1) % ORDERS.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [paused, reduce]);

  const active = ORDERS[orderIndex];

  return (
    <article
      className="mp-live"
      aria-label={t("previewLabel")}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <header className="mp-live__head">
        <div className="mp-live__head-copy min-w-0">
          <strong>{t("previewTitle")}</strong>
          <Badge variant="success-light" radius="full" className="mp-live__live">
            <span className="mp-live__dot" aria-hidden="true" />
            {t("live")}
          </Badge>
        </div>
      </header>

      <ul className="mp-live__orders">
        {ORDERS.map((id) => {
          const meta = ORDER_META[id];
          const highlight = id === active;
          const body = (
            <div className="mp-live__line">
              <span className="mp-live__logo" aria-hidden="true">
                <Image
                  src={marketplaceLogoSrc(id)}
                  alt=""
                  width={32}
                  height={32}
                />
              </span>
              <div className="mp-live__copy min-w-0">
                <div className="mp-live__title">
                  <strong>{t(`orders.${id}.platform`)}</strong>
                  <code>{t(`orders.${id}.number`)}</code>
                </div>
                <Badge variant={meta.statusVariant} radius="full" size="sm">
                  {t(`orders.${id}.status`)}
                </Badge>
              </div>
            </div>
          );

          return (
            <li key={id} className={cn("mp-live__order", highlight && "is-on")}>
              {highlight && seen && !reduce ? (
                <BlurFade key={orderIndex} duration={0.3} offset={6} blur="4px" direction="up">
                  {body}
                </BlurFade>
              ) : (
                body
              )}
            </li>
          );
        })}
      </ul>

      <div className="mp-live__bot">
        <span className="mp-live__bot-avatar" aria-hidden="true">
          <BotIcon />
        </span>
        <div className="mp-live__bot-bubble">
          <span>{t("botLabel")}</span>
          <strong>{t("botReply")}</strong>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {t(`orders.${active}.platform`)} {t(`orders.${active}.number`)}{" "}
        {t(`orders.${active}.status`)}
      </p>
    </article>
  );
}

export function MarketplaceHero() {
  const t = useTranslations("MarketplaceProductPage");
  const { primaryAction, secondaryAction } = useProductHeroActions({
    placement: "hero-marketplace",
    demoSource: "marketplace-hero",
  });

  const stats: FluxPayStat[] = [
    { text: t("hero.statPlatformsValue"), label: t("hero.statPlatformsLabel") },
    { text: t("hero.statSyncValue"), label: t("hero.statSyncLabel") },
  ];

  return (
    <ProductHeroFrame>
      <FluxPay
        artwork={false}
        className="marketplace-flux-hero"
        badge={t("hero.badge")}
        titleLines={[t("hero.titleLine1"), t("hero.titleLine2")]}
        titleLinesPhone={[t("hero.titleLinePhone1"), t("hero.titleLinePhone2")]}
        lead={t("hero.lead")}
        leadPhone={t("hero.leadPhone")}
        primaryAction={primaryAction}
        secondaryAction={secondaryAction}
        aside={<LiveOrders />}
        stats={stats}
        height="calc(100svh - var(--header-height, 3.5rem) - 1px)"
        fonts={{
          sans: "var(--font-sans, ui-sans-serif, system-ui, sans-serif)",
          serif: "var(--font-heading, ui-serif, Georgia, serif)",
          mono: "var(--font-mono, ui-monospace, monospace)",
        }}
        palette={{
          night: "#ffffff",
          ink: "#0f172a",
        }}
      />
    </ProductHeroFrame>
  );
}
