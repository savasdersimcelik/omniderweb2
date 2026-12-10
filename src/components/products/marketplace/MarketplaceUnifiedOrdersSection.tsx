"use client";

import Image from "next/image";
import {
  ArrowRightIcon,
  ClipboardListIcon,
  KeyRoundIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import {
  marketplaceLogoSrc,
  type MarketplaceLogoId,
} from "./marketplaceLogos";

import "./marketplace-sections.css";
import "./marketplace-orders.css";

const ROWS = [
  {
    id: "ty",
    logo: "trendyol" as const satisfies MarketplaceLogoId,
    statusVariant: "warning-light" as const,
  },
  {
    id: "amz",
    logo: "amazon" as const satisfies MarketplaceLogoId,
    statusVariant: "info-light" as const,
  },
  {
    id: "woo",
    logo: null,
    statusVariant: "primary-light" as const,
  },
  {
    id: "hb",
    logo: "hepsiburada" as const satisfies MarketplaceLogoId,
    statusVariant: "success-light" as const,
  },
] as const;

export function MarketplaceUnifiedOrdersSection() {
  const t = useTranslations("MarketplaceProductPage.orders");

  return (
    <section
      id="marketplace-orders"
      className="mp-section mp-section--orders border-t border-line"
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

          <article className="mp-widget mp-browser-frame" aria-label={t("listLabel")}>
            <div className="mp-browser-chrome">
              <div className="mp-browser-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="mp-browser-url">app.omnider.com/marketplace/orders</div>
              <Badge variant="primary-light" radius="full" size="sm">
                <KeyRoundIcon className="mr-1 size-3" aria-hidden="true" />
                {t("ssoBadge")}
              </Badge>
            </div>

            <div className="mp-browser-body">
              <aside className="mp-browser-sidebar" aria-hidden="true">
                <div className="mp-browser-brand">
                  <span className="mp-browser-brand__dot" />
                  <span>Omnider</span>
                </div>
                <div className="mp-browser-nav">
                  <span className="is-active" />
                  <span />
                  <span />
                  <span />
                </div>
              </aside>

              <div className="mp-browser-main">
                <div className="mp-orders-sso" aria-label={t("sso")}>
                  <span className="mp-orders-sso__mark" aria-hidden="true">
                    <KeyRoundIcon className="size-4" />
                  </span>
                  <div className="mp-orders-sso__copy min-w-0">
                    <p className="mp-orders-sso__kicker">{t("ssoKicker")}</p>
                    <p className="mp-orders-sso__path">
                      <strong>{t("ssoFrom")}</strong>
                      <ArrowRightIcon aria-hidden="true" className="size-3.5" />
                      <strong>{t("ssoTo")}</strong>
                    </p>
                  </div>
                  <Badge variant="success-light" radius="full" size="sm">
                    {t("live")}
                  </Badge>
                </div>

                <ul className="mp-orders-list">
                  {ROWS.map(({ id, logo, statusVariant }) => (
                    <li key={id} className="mp-orders-row">
                      <span className="mp-orders-row__logo" aria-hidden="true">
                        {logo ? (
                          <Image
                            src={marketplaceLogoSrc(logo)}
                            alt=""
                            width={32}
                            height={32}
                          />
                        ) : (
                          <span className="mp-orders-row__mark">
                            {t(`rows.${id}.mark`)}
                          </span>
                        )}
                      </span>

                      <div className="mp-orders-row__main min-w-0">
                        <p className="mp-orders-row__title">
                          <strong>{t(`rows.${id}.platform`)}</strong>
                          <span>{t(`rows.${id}.number`)}</span>
                        </p>
                        <p className="mp-orders-row__meta">
                          <span>{t(`rows.${id}.amount`)}</span>
                          <span aria-hidden="true">·</span>
                          <span>{t(`rows.${id}.notice`)}</span>
                        </p>
                      </div>

                      <Badge variant={statusVariant} radius="full">
                        {t(`rows.${id}.status`)}
                      </Badge>
                    </li>
                  ))}
                </ul>

                <p className="mp-orders-card__note">{t("ssoNote")}</p>
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
