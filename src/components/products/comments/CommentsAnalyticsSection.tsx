"use client";

import { ChartColumnIcon, ClockIcon, InboxIcon, MessagesSquareIcon, SparklesIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { PlatformIcon } from "@/components/ui/PlatformIcon";

import "./comments-section.css";
import "./comments-analytics.css";

const SEGMENTS = ["awaiting", "replied", "auto_replied", "hidden"] as const;
const CHANNELS = [
  { id: "instagram", icon: "instagram", width: "46%" },
  { id: "facebook", icon: "facebook", width: "33%" },
  { id: "google", icon: "google-business", width: "21%" },
] as const;

export function CommentsAnalyticsSection() {
  const t = useTranslations("CommentsProductPage.analytics");

  return (
    <section
      id="comments-analytics"
      className="cm-section border-t border-line"
      aria-labelledby="comments-analytics-title"
    >
      <Container className="section">
        <header className="cm-section__header">
          <div>
            <p className="wa-section-label">
              <ChartColumnIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="comments-analytics-title" className="heading-section mt-3">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="cm-stats">
          <article className="cm-stat">
            <ClockIcon aria-hidden="true" />
            <p className="cm-stat__value">{t("response.value")}</p>
            <h3 className="cm-stat__label">{t("response.label")}</h3>
            <p className="cm-stat__hint">{t("response.hint")}</p>
          </article>

          <article className="cm-stat">
            <SparklesIcon aria-hidden="true" />
            <p className="cm-stat__value">{t("rate.value")}</p>
            <h3 className="cm-stat__label">{t("rate.label")}</h3>
            <p className="cm-stat__hint">{t("rate.hint")}</p>
          </article>

          <article className="cm-stat cm-stat--tall">
            <InboxIcon aria-hidden="true" />
            <p className="cm-stat__value">{t("queue.value")}</p>
            <h3 className="cm-stat__label">{t("queue.label")}</h3>
            <p className="cm-stat__hint">{t("queue.hint")}</p>
            <div className="cm-chart" role="img" aria-label={t("queue.barLabel")}>
              {SEGMENTS.map((id) => (
                <div key={id} className={`cm-col is-${id === "auto_replied" ? "auto" : id}`}>
                  <span className="cm-col__track">
                    <span className="cm-col__bar" />
                  </span>
                  <span className="cm-col__count tabular-nums">{t(`queue.segments.${id}.count`)}</span>
                  <span className="cm-col__name">{t(`queue.segments.${id}.label`)}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="cm-stat">
            <MessagesSquareIcon aria-hidden="true" />
            <p className="cm-stat__value">{t("total.value")}</p>
            <h3 className="cm-stat__label">{t("total.label")}</h3>
            <p className="cm-stat__hint">{t("total.hint")}</p>
          </article>

          <article className="cm-stat">
            <ul className="cm-channel">
              {CHANNELS.map((channel) => (
                <li key={channel.id} className="cm-channel__row">
                  <PlatformIcon name={channel.icon} alt="" size={16} frameClassName="h-5 w-5" />
                  <span className="min-w-0">
                    <span className="cm-channel__name">{t(`total.names.${channel.id}`)}</span>
                    <span className="cm-channel__track" aria-hidden="true">
                      <span style={{ width: channel.width }} />
                    </span>
                  </span>
                  <span className="text-sm font-medium tabular-nums">
                    {t(`total.channels.${channel.id}`)}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Container>
    </section>
  );
}
