"use client";

import { PackageIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";

import "./marketplace-sections.css";

const CHANNELS = ["trendyol", "hepsiburada", "shopify"] as const;

export function MarketplaceStockPricingSection() {
  const t = useTranslations("MarketplaceProductPage.stock");

  return (
    <section
      id="marketplace-stock"
      className="mp-section border-t border-line"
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
          </header>

          <article className="mp-widget mp-board" aria-label={t("cardLabel")}>
            <p className="mp-sku">
              <span>{t("skuLabel")}</span>
              <strong>{t("sku")}</strong>
            </p>
            <p className="mp-row">
              <span className="mp-mark" data-platform="trendyol" aria-hidden="true">
                ST
              </span>
              <span>
                <span>{t("masterLabel")}</span>
                <strong>{t("master")}</strong>
              </span>
              <span className="mp-delta">{t("delta")}</span>
            </p>
            <ul className="mp-rows" aria-label={t("channelsLabel")}>
              {CHANNELS.map((id) => (
                <li key={id} className="mp-row">
                  <span className="mp-mark" data-platform={id} aria-hidden="true">
                    {id === "trendyol" ? "TY" : id === "hepsiburada" ? "HB" : "SH"}
                  </span>
                  <span>
                    <span>{t(`channels.${id}`)}</span>
                    <strong>{t("channelStock")}</strong>
                  </span>
                  <span className="mp-delta">{t("delta")}</span>
                </li>
              ))}
            </ul>
            <p className="mp-rule">{t("rule")}</p>
            <p className="mp-row">
              <span className="mp-pill">{t("priceLabel")}</span>
              <strong>{t("price")}</strong>
              <span className="mp-delta">{t("priceDelta")}</span>
            </p>
          </article>
        </div>
      </Container>
    </section>
  );
}
