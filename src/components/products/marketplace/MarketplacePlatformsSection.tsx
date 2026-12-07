"use client";

import { StoreIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";

import "./marketplace-sections.css";

const GROUPS = {
  marketplaces: [
    "trendyol",
    "hepsiburada",
    "n11",
    "amazon",
    "ciceksepeti",
    "pazarama",
    "pttavm",
    "idefix",
  ],
  stores: ["woocommerce", "shopify", "opencart", "ticimax"],
} as const;

const MARKS: Record<string, string> = {
  trendyol: "TY",
  hepsiburada: "HB",
  n11: "N11",
  amazon: "AZ",
  ciceksepeti: "ÇS",
  pazarama: "PZ",
  pttavm: "PTT",
  idefix: "ID",
  woocommerce: "WC",
  shopify: "SH",
  opencart: "OC",
  ticimax: "TX",
};

export function MarketplacePlatformsSection() {
  const t = useTranslations("MarketplaceProductPage.platforms");

  return (
    <section
      id="marketplace-platforms"
      className="mp-section border-t border-line"
      aria-labelledby="marketplace-platforms-title"
    >
      <Container className="section">
        <div className="mp-stack">
          <header className="section-intro mp-copy">
            <p className="wa-section-label">
              <StoreIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="marketplace-platforms-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="mp-widget mp-board" aria-label={t("boardLabel")}>
            {(Object.keys(GROUPS) as Array<keyof typeof GROUPS>).map((group) => (
              <div key={group} className="mp-group">
                <h3>{t(`groups.${group}`)}</h3>
                <ul className="mp-grid">
                  {GROUPS[group].map((id) => (
                    <li key={id} className="mp-platform">
                      <span className="mp-mark" data-platform={id} aria-hidden="true">
                        {MARKS[id]}
                      </span>
                      <p className="mp-platform__name">{t(`names.${id}`)}</p>
                      <p className="mp-platform__badges">
                        <span className="mp-pill">{t("connected")}</span>
                        <span className="mp-pill is-quiet">{t("sync")}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
