"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ctaActionMarkers } from "@/components/cta";
import { useDemoModal } from "@/components/demo";
import { BlurFade } from "@/components/ui/blur-fade";
import { ProductHeroFrame } from "@/components/products/shared/ProductHeroFrame";
import FluxPay, { type FluxPayStat } from "@/components/ui/fluxpay";
import { cn } from "@/lib/utils";

import "./marketplace-hero.css";

const ORDERS = ["trendyol", "hepsiburada", "shopify"] as const;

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

function OrderLine({ id }: { id: OrderId }) {
  const t = useTranslations("MarketplaceProductPage.hero.orders");

  return (
    <>
      <strong>
        {t(`${id}.platform`)} · {t(`${id}.number`)}
      </strong>
      <span>{t(`${id}.status`)}</span>
    </>
  );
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
        <strong>{t("previewTitle")}</strong>
        <span className="mp-live__dot" aria-hidden="true" />
      </header>
      <ul className="mp-live__orders">
        {ORDERS.map((id) => {
          const line = (
            <div className="mp-live__line">
              <OrderLine id={id} />
            </div>
          );
          const highlight = id === active;
          return (
            <li key={id} className={cn("mp-live__order", highlight && "is-on")}>
              {highlight && seen && !reduce ? (
                <BlurFade key={orderIndex} duration={0.3} offset={6} blur="4px" direction="up">
                  {line}
                </BlurFade>
              ) : (
                line
              )}
            </li>
          );
        })}
      </ul>
      <p className="mp-live__bot">
        <span>{t("botLabel")}</span>
        <strong>{t("botReply")}</strong>
      </p>
      <div className="mp-live__foot">
        <p className="sr-only" aria-live="polite">
          {t(`orders.${active}.platform`)} {t(`orders.${active}.number`)} {t(`orders.${active}.status`)}
        </p>
        <button
          type="button"
          className="mp-live__pause"
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? t("resume") : t("pause")}
        </button>
      </div>
    </article>
  );
}

export function MarketplaceHero() {
  const t = useTranslations("MarketplaceProductPage");
  const { openDemo } = useDemoModal();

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
      primaryAction={{
        label: t("ctaPrimary"),
        href: "#demo",
        ...ctaActionMarkers("demo", "hero-marketplace"),
        onClick: (event) => {
          event.preventDefault();
          openDemo("marketplace-hero");
        },
      }}
      secondaryAction={{
        label: t("ctaSecondary"),
        href: "/register",
        ...ctaActionMarkers("register", "hero-marketplace"),
      }}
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
        ink: "var(--color-foreground)",
      }}
      />
    </ProductHeroFrame>
  );
}
