"use client";

import { BotIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { PlatformIcon } from "@/components/ui/PlatformIcon";

import "./marketplace-sections.css";

export function MarketplaceChatbotLookupSection() {
  const t = useTranslations("MarketplaceProductPage.chat");

  return (
    <section
      id="marketplace-chat"
      className="mp-section border-t border-line"
      aria-labelledby="marketplace-chat-title"
    >
      <Container className="section">
        <div className="mp-split">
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

          <article className="mp-widget mp-board mp-chat" aria-label={t("cardLabel")}>
            <p className="mp-chat__meta">
              <PlatformIcon name="whatsapp" className="mr-1 inline-flex h-5 w-5" size={14} />
              <PlatformIcon name="webchat" className="mr-1 inline-flex h-5 w-5" size={14} />
              {t("channels")}
            </p>
            <p className="mp-chat__bubble">{t("question")}</p>
            <p className="mp-chat__meta">{t("node")}</p>
            <div className="mp-card">
              <h3>{t("orderTitle")}</h3>
              <p>{t("orderBody")}</p>
              <p className="mp-card__foot">
                <span className="mp-pill">{t("orderStatus")}</span>
                <span>{t("reply")}</span>
              </p>
            </div>
            <div className="mp-card">
              <h3>{t("productTitle")}</h3>
              <p>{t("productBody")}</p>
              <p className="mp-card__foot">
                <span className="mp-pill is-quiet">{t("catalog")}</span>
                <span>{t("stock")}</span>
              </p>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
