"use client";

import Image from "next/image";
import { BotIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { marketplaceLogoSrc } from "./marketplaceLogos";

import "./marketplace-sections.css";
import "./marketplace-chat.css";

export function MarketplaceChatbotLookupSection() {
  const t = useTranslations("MarketplaceProductPage.chat");

  return (
    <section
      id="marketplace-chat"
      className="mp-section mp-section--chat border-t border-line"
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

              <div className="mp-visual-frame flex flex-col justify-between">
                <Image
                  src="/images/products/marketplace/chatbot-support-scene.jpg"
                  alt={t("orderCardLabel")}
                  width={1200}
                  height={900}
                  className="w-full flex-1 object-cover"
                />
                <div className="mp-visual-overlay">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="mp-chat-order__logo" aria-hidden="true">
                      <Image
                        src={marketplaceLogoSrc("trendyol")}
                        alt=""
                        width={28}
                        height={28}
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="mp-chat-order__kicker truncate">{t("orderKicker")}</p>
                      <p className="mp-chat-order__title truncate">{t("orderNumber")}</p>
                    </div>
                  </div>
                  <Badge variant="success-light" radius="full">
                    {t("orderStatus")}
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
