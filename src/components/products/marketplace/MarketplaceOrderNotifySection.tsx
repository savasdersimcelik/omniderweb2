"use client";

import { useState } from "react";
import { BellIcon, PhoneIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { cn } from "@/lib/utils";

import "./marketplace-sections.css";

const STATUSES = ["new", "preparing", "invoiced", "shipped"] as const;
const CHANNELS = ["whatsapp", "email", "sms", "call"] as const;
const TOKENS = ["customer_name", "order_number", "total_amount"] as const;

type StatusId = (typeof STATUSES)[number];
type ChannelId = (typeof CHANNELS)[number];

const CHANNEL_ICONS = {
  whatsapp: "whatsapp-business",
  email: "email",
  sms: "sms",
} as const;

export function MarketplaceOrderNotifySection() {
  const t = useTranslations("MarketplaceProductPage.notify");
  const [status, setStatus] = useState<StatusId>("shipped");
  const [channel, setChannel] = useState<ChannelId>("whatsapp");

  const preview = t(`templates.${status}.${channel}`, {
    customer_name: t("sample.customer"),
    order_number: t("sample.order"),
    total_amount: t("sample.total"),
  });

  return (
    <section
      id="marketplace-notify"
      className="mp-section border-t border-line"
      aria-labelledby="marketplace-notify-title"
    >
      <Container className="section">
        <div className="mp-split mp-split--widget-lead">
          <header className="section-intro mp-copy">
            <p className="wa-section-label">
              <BellIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="marketplace-notify-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="mp-widget mp-board">
            <div className="mp-tabs" role="tablist" aria-label={t("statusLabel")}>
              {STATUSES.map((id) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  className={cn(status === id && "is-on")}
                  aria-selected={status === id}
                  onClick={() => setStatus(id)}
                >
                  {t(`statuses.${id}`)}
                </button>
              ))}
            </div>
            <div className="mp-tabs" role="tablist" aria-label={t("channelLabel")}>
              {CHANNELS.map((id) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  className={cn(channel === id && "is-on")}
                  aria-selected={channel === id}
                  onClick={() => setChannel(id)}
                >
                  {id === "call" ? (
                    <PhoneIcon aria-hidden="true" className="mr-1 inline size-3.5" />
                  ) : (
                    <PlatformIcon
                      name={CHANNEL_ICONS[id]}
                      className="mr-1 inline-flex h-5 w-5"
                      size={14}
                    />
                  )}
                  {t(`channels.${id}`)}
                </button>
              ))}
            </div>
            <div id="marketplace-notify-preview" className="mp-preview" role="tabpanel">
              <span>{t("previewLabel")}</span>
              <p aria-live="polite">{preview}</p>
            </div>
            <ul className="mp-tokens" aria-label={t("tokensLabel")}>
              {TOKENS.map((token) => (
                <li key={token}>{`{${token}}`}</li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
