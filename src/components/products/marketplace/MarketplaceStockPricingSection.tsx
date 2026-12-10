"use client";

import Image from "next/image";
import { PackageIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { RegisterCtaLink } from "@/components/cta";
import { DemoRequestButton } from "@/components/demo";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import {
  marketplaceLogoSrc,
  type MarketplaceLogoId,
} from "./marketplaceLogos";

import "./marketplace-sections.css";
import "./marketplace-stock.css";

const CHANNELS = ["trendyol", "hepsiburada", "shopify"] as const satisfies ReadonlyArray<
  MarketplaceLogoId
>;

const POINTS = ["catalog", "publish", "pricing"] as const;

export function MarketplaceStockPricingSection() {
  const t = useTranslations("MarketplaceProductPage.stock");
  const tHero = useTranslations("ProductHero");

  return (
    <section
      id="marketplace-stock"
      className="mp-section mp-section--stock border-t border-line"
      aria-labelledby="marketplace-stock-title"
    >
      <Container className="section">
        <div className="mp-split">
          <header className="section-intro mp-copy">
            <p className="wa-section-label">
              <PackageIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="marketplace-stock-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
            <ul className="mp-stock-points">
              {POINTS.map((id) => (
                <li key={id}>
                  <span className="mp-stock-points__dot" aria-hidden="true" />
                  <span>
                    <strong>{t(`points.${id}.title`)}</strong>
                    <span>{t(`points.${id}.blurb`)}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-2">
              <DemoRequestButton
                placement="marketplace-stock"
                source="marketplace-stock"
                className="btn-primary"
              >
                {tHero("ctaPrimary")}
              </DemoRequestButton>
              <RegisterCtaLink
                placement="marketplace-stock"
                className="btn-secondary"
              >
                {tHero("ctaSecondary")}
              </RegisterCtaLink>
            </div>
          </header>

          <article className="mp-widget mp-visual-frame" aria-label={t("cardLabel")}>
            <Image
              src="/images/products/marketplace/stock-sync-hub.jpg"
              alt={t("cardLabel")}
              width={1200}
              height={900}
              className="w-full object-cover"
            />
            <div className="mp-visual-overlay">
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex -space-x-1.5" aria-hidden="true">
                  {CHANNELS.map((id) => (
                    <span
                      key={id}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line bg-surface shadow-xs"
                    >
                      <Image
                        src={marketplaceLogoSrc(id)}
                        alt=""
                        width={18}
                        height={18}
                      />
                    </span>
                  ))}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-foreground">
                    {t("sku")}
                  </p>
                  <p className="truncate text-[11px] text-muted-foreground">
                    {t("master")} · {t("price")}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant="primary-light" radius="full" size="sm">
                  {t("rule")}
                </Badge>
                <Badge variant="success-light" radius="full" size="sm">
                  {t("synced")}
                </Badge>
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
