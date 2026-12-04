"use client";

import { ChartColumnIcon } from "lucide-react";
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
            <h3 className="cm-stat__label">{t("response.label")}</h3>
            <p className="cm-stat__value">{t("response.value")}</p>
            <p className="cm-stat__hint">{t("response.hint")}</p>
          </article>
          <article className="cm-stat">
            <h3 className="cm-stat__label">{t("rate.label")}</h3>
            <p className="cm-stat__value">{t("rate.value")}</p>
            <p className="cm-stat__hint">{t("rate.hint")}</p>
          </article>
          <article className="cm-stat">
            <h3 className="cm-stat__label">{t("queue.label")}</h3>
            <p className="cm-stat__value">{t("queue.value")}</p>
            <div className="cm-bar" role="img" aria-label={t("queue.barLabel")}>
              {SEGMENTS.map((id) => (
                <span key={id} className={`is-${id === "auto_replied" ? "auto" : id}`} />
              ))}
            </div>
            <ul className="cm-legend">
              {SEGMENTS.map((id) => (
                <li key={id}>
                  <span>{t(`queue.segments.${id}.label`)}</span>
                  <span className="tabular-nums">{t(`queue.segments.${id}.count`)}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="cm-stat">
            <h3 className="cm-stat__label">{t("total.label")}</h3>
            <p className="cm-stat__value">{t("total.value")}</p>
            <ul className="cm-channel">
              {CHANNELS.map((channel) => (
                <li key={channel.id} className="cm-channel__row">
                  <PlatformIcon name={channel.icon} alt="" size={16} frameClassName="h-5 w-5" />
                  <span className="cm-channel__track" aria-hidden="true">
                    <span style={{ width: channel.width }} />
                  </span>
                  <span className="text-xs tabular-nums">{t(`total.channels.${channel.id}`)}</span>
                </li>
              ))}
            </ul>
            <p className="cm-stat__hint">{t("total.hint")}</p>
          </article>
        </div>
      </Container>
    </section>
  );
}
