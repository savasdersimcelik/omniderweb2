"use client";

import Image from "next/image";
import { BotIcon, PackageIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { marketplaceLogoSrc } from "./marketplaceLogos";

import "./marketplace-sections.css";
import "./marketplace-chat.css";

const FIELDS = ["cargo", "total", "source"] as const;

export function MarketplaceChatbotLookupSection() {
  const t = useTranslations("MarketplaceProductPage.chat");

  return (
    <section
      id="marketplace-chat"
      className="mp-section border-t border-line"
      aria-labelledby="marketplace-chat-title"
    >
      <Container className="section">
        <div className="mp-stack">
          <header className="section-intro mp-copy">
            <p className="wa-section-label">
              <BotIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="marketplace-chat-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <article className="mp-widget mp-chat-card" aria-label={t("cardLabel")}>
            <header className="mp-chat-card__head">
              <div className="mp-chat-card__channels">
                <PlatformIcon
                  name="whatsapp"
                  size={16}
                  frameClassName="h-6 w-6"
                />
                <PlatformIcon
                  name="webchat"
                  size={16}
                  frameClassName="h-6 w-6"
                />
                <span>{t("channels")}</span>
              </div>
              <Badge variant="primary-light" radius="full" size="sm">
                {t("node")}
              </Badge>
            </header>

            <div className="mp-chat-card__body">
              <div className="mp-chat-thread" aria-label={t("threadLabel")}>
                <div className="mp-chat-thread__row is-user">
                  <p className="mp-chat-thread__bubble is-user">{t("question")}</p>
                </div>
                <p className="mp-chat-thread__tool">
                  <BotIcon aria-hidden="true" className="size-3.5" />
                  {t("toolHint")}
                </p>
                <div className="mp-chat-thread__row is-bot">
                  <span className="mp-chat-thread__avatar" aria-hidden="true">
                    <BotIcon className="size-3.5" />
                  </span>
                  <div className="mp-chat-thread__stack">
                    <p className="mp-chat-thread__bubble is-bot">{t("reply")}</p>
                    <span className="mp-chat-thread__time">{t("sentAt")}</span>
                  </div>
                </div>
              </div>

              <div className="mp-chat-result">
                <div className="mp-chat-order" aria-label={t("orderCardLabel")}>
                  <header className="mp-chat-order__head">
                    <span className="mp-chat-order__logo" aria-hidden="true">
                      <Image
                        src={marketplaceLogoSrc("trendyol")}
                        alt=""
                        width={32}
                        height={32}
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="mp-chat-order__kicker">{t("orderKicker")}</p>
                      <p className="mp-chat-order__title">{t("orderNumber")}</p>
                    </div>
                    <Badge variant="success-light" radius="full">
                      {t("orderStatus")}
                    </Badge>
                  </header>

                  <dl className="mp-chat-order__fields">
                    {FIELDS.map((id) => (
                      <div key={id}>
                        <dt>{t(`fields.${id}.label`)}</dt>
                        <dd>{t(`fields.${id}.value`)}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mp-chat-order__note">{t("orderBody")}</p>
                </div>

                <div className="mp-chat-product" aria-label={t("productCardLabel")}>
                  <span className="mp-chat-product__icon" aria-hidden="true">
                    <PackageIcon className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="mp-chat-product__title">{t("productTitle")}</p>
                    <p className="mp-chat-product__meta">{t("productBody")}</p>
                  </div>
                  <Badge variant="info-light" radius="full" size="sm">
                    {t("stock")}
                  </Badge>
                </div>
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
