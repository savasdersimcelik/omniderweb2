"use client";

import { ClipboardListIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";

import "./marketplace-sections.css";

const ROWS = ["ty", "amz", "woo", "hb"] as const;

export function MarketplaceUnifiedOrdersSection() {
  const t = useTranslations("MarketplaceProductPage.orders");

  return (
    <section
      id="marketplace-orders"
      className="mp-section border-t border-line"
      aria-labelledby="marketplace-orders-title"
    >
      <Container className="section">
        <div className="mp-stack">
          <header className="section-intro mp-copy">
            <p className="wa-section-label">
              <ClipboardListIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="marketplace-orders-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="mp-widget mp-board">
            <ul className="mp-orders" aria-label={t("listLabel")}>
              {ROWS.map((id) => (
                <li key={id} className="mp-order">
                  <span className="mp-mark" data-platform={t(`rows.${id}.platformId`)} aria-hidden="true">
                    {t(`rows.${id}.mark`)}
                  </span>
                  <span>
                    <strong>
                      {t(`rows.${id}.platform`)} · {t(`rows.${id}.number`)}
                    </strong>
                    <span className="mp-rule">{t(`rows.${id}.amount`)}</span>
                  </span>
                  <span className="mp-card__foot">
                    <span className="mp-pill">{t(`rows.${id}.status`)}</span>
                    <span className="mp-pill is-quiet">{t(`rows.${id}.notice`)}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mp-sso">
              <span className="mp-pill">{t("ssoBadge")}</span>
              <strong>{t("sso")}</strong>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
