"use client";

import Image from "next/image";
import { PackageIcon } from "lucide-react";
import { useTranslations } from "next-intl";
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
          </header>

          <article className="mp-widget mp-stock-card" aria-label={t("cardLabel")}>
            <header className="mp-stock-card__head">
              <div className="mp-stock-card__product min-w-0">
                <span>{t("skuLabel")}</span>
                <strong>{t("sku")}</strong>
              </div>
              <Badge variant="success-light" radius="full">
                {t("synced")}
              </Badge>
            </header>

            <div className="mp-stock-card__hub">
              <p className="mp-stock-card__hub-label">{t("hubLabel")}</p>
              <div className="mp-stock-card__metric">
                <span>{t("masterLabel")}</span>
                <p className="mp-stock-card__values">
                  <strong>{t("master")}</strong>
                  <Badge variant="warning-light" radius="full" size="sm">
                    {t("delta")}
                  </Badge>
                </p>
              </div>
            </div>

            <p className="mp-stock-card__bridge">{t("published")}</p>

            <ul className="mp-stock-card__channels" aria-label={t("channelsLabel")}>
              {CHANNELS.map((id) => (
                <li key={id} className="mp-stock-card__channel">
                  <span className="mp-stock-card__logo" aria-hidden="true">
                    <Image
                      src={marketplaceLogoSrc(id)}
                      alt=""
                      width={32}
                      height={32}
                    />
                  </span>
                  <div className="mp-stock-card__channel-copy min-w-0">
                    <strong>{t(`channels.${id}`)}</strong>
                    <span>{t("channelStock")}</span>
                  </div>
                  <Badge variant="success-light" radius="full" size="sm">
                    {t("synced")}
                  </Badge>
                </li>
              ))}
            </ul>

            <div className="mp-stock-card__price">
              <Badge variant="primary-light" radius="full">
                {t("rule")}
              </Badge>
              <div className="mp-stock-card__price-row">
                <span>{t("priceLabel")}</span>
                <p className="mp-stock-card__values">
                  <strong>{t("price")}</strong>
                  <Badge variant="info-light" radius="full" size="sm">
                    {t("priceDelta")}
                  </Badge>
                </p>
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
