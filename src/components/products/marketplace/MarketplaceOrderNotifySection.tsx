"use client";

import {
  BellIcon,
  CheckIcon,
  PhoneIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { PlatformIcon } from "@/components/ui/PlatformIcon";

import "./marketplace-sections.css";
import "./marketplace-notify.css";

const STATUSES = ["new", "preparing", "invoiced", "shipped"] as const;
const ACTIVE_STATUS = "shipped" as const;
const ACTIVE_CHANNEL = "whatsapp" as const;

const CHANNELS = [
  { id: "whatsapp", icon: "whatsapp-business" as const },
  { id: "email", icon: "email" as const },
  { id: "sms", icon: "sms" as const },
  { id: "call", icon: null },
] as const;

const TOKENS = ["customer_name", "order_number", "total_amount"] as const;

export function MarketplaceOrderNotifySection() {
  const t = useTranslations("MarketplaceProductPage.notify");
  const activeIndex = STATUSES.indexOf(ACTIVE_STATUS);

  const preview = t(`templates.${ACTIVE_STATUS}.${ACTIVE_CHANNEL}`, {
    customer_name: t("sample.customer"),
    order_number: t("sample.order"),
    total_amount: t("sample.total"),
  });

  return (
    <section
      id="marketplace-notify"
      className="mp-section mp-section--notify border-t border-line"
      aria-labelledby="marketplace-notify-title"
    >
      <Container className="section">
        <div className="mp-stack">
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

          <article className="mp-widget mp-notify-card" aria-label={t("cardLabel")}>
            <header className="mp-notify-card__head">
              <div className="mp-notify-card__order min-w-0">
                <p className="mp-notify-card__kicker">{t("orderLabel")}</p>
                <p className="mp-notify-card__meta">
                  <strong>{t("sample.order")}</strong>
                  <span aria-hidden="true">·</span>
                  <span>{t("sample.customer")}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t("sample.total")}</span>
                </p>
              </div>
              <Badge variant="success-light" radius="full">
                {t(`statuses.${ACTIVE_STATUS}`)}
              </Badge>
            </header>

            <ol className="mp-notify-rail" aria-label={t("statusLabel")}>
              {STATUSES.map((id, index) => {
                const done = index < activeIndex;
                const current = index === activeIndex;
                return (
                  <li
                    key={id}
                    className={
                      current
                        ? "is-current"
                        : done
                          ? "is-done"
                          : "is-todo"
                    }
                    aria-current={current ? "step" : undefined}
                  >
                    <span className="mp-notify-rail__node" aria-hidden="true">
                      {done || current ? <CheckIcon /> : null}
                    </span>
                    <span className="mp-notify-rail__label">
                      {t(`statuses.${id}`)}
                    </span>
                  </li>
                );
              })}
            </ol>

            <p className="mp-notify-card__bridge">{t("bridge")}</p>

            <div className="mp-notify-card__body">
              <div className="mp-notify-preview">
                <div className="mp-notify-preview__bar">
                  <PlatformIcon
                    name="whatsapp-business"
                    size={18}
                    frameClassName="h-7 w-7"
                  />
                  <div className="min-w-0">
                    <p className="mp-notify-preview__channel">
                      {t(`channels.${ACTIVE_CHANNEL}`)}
                    </p>
                    <p className="mp-notify-preview__to">
                      {t("toLabel", { name: t("sample.customer") })}
                    </p>
                  </div>
                  <Badge variant="success-light" radius="full" size="sm">
                    {t("sent")}
                  </Badge>
                </div>
                <div className="mp-notify-preview__bubble">
                  <p>{preview}</p>
                  <span>{t("sentAt")}</span>
                </div>
                <ul className="mp-notify-tokens" aria-label={t("tokensLabel")}>
                  {TOKENS.map((token) => (
                    <li key={token}>{`{${token}}`}</li>
                  ))}
                </ul>
              </div>

              <div className="mp-notify-channels">
                <p className="mp-notify-channels__label">{t("channelLabel")}</p>
                <ul className="mp-notify-channels__list">
                  {CHANNELS.map(({ id, icon }) => {
                    const active = id === ACTIVE_CHANNEL;
                    return (
                      <li
                        key={id}
                        className={active ? "is-active" : undefined}
                      >
                        <span className="mp-notify-channels__icon" aria-hidden="true">
                          {icon ? (
                            <PlatformIcon
                              name={icon}
                              size={16}
                              frameClassName="h-6 w-6"
                            />
                          ) : (
                            <PhoneIcon className="size-4" />
                          )}
                        </span>
                        <span className="min-w-0">
                          <strong>{t(`channels.${id}`)}</strong>
                          <span>
                            {active ? t("channelActive") : t("channelReady")}
                          </span>
                        </span>
                        {active ? (
                          <Badge variant="primary-light" radius="full" size="sm">
                            {t("active")}
                          </Badge>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
                <p className="mp-notify-channels__note">{t("templateNote")}</p>
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
