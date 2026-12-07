import { GaugeIcon, ShieldCheckIcon, TimerIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";

import "./messaging-panels.css";

export async function MessagingHealthSection() {
  const t = await getTranslations("MessagingProductPage.health");

  return (
    <section
      id="messaging-health"
      className="mp-panel border-t border-line"
      aria-labelledby="messaging-health-title"
    >
      <Container className="section">
        <header className="section-intro mp-panel__header">
          <div>
            <p className="wa-section-label">
              <ShieldCheckIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="messaging-health-title" className="heading-section mp-panel__title mt-3">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="mp-panel__board">
        <ul className="mp-panel__health">
          <li className="mp-panel__card">
            <p className="inline-flex items-center gap-2 text-xs font-medium text-ink-subtle">
              <TimerIcon className="h-4 w-4" aria-hidden="true" />
              {t("window.label")}
            </p>
            <p className="mt-2 text-sm font-semibold tabular-nums">{t("window.value")}</p>
            <div
              className="mp-panel__meter mt-3"
              role="progressbar"
              aria-valuenow={78}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={t("window.label")}
            >
              <span />
            </div>
            <p className="mt-3 text-sm leading-6 text-ink-subtle">{t("window.meta")}</p>
            <p className="mt-2 text-sm leading-6">{t("window.alert")}</p>
          </li>
          <li className="mp-panel__card">
            <p className="inline-flex items-center gap-2 text-xs font-medium text-ink-subtle">
              <GaugeIcon className="h-4 w-4" aria-hidden="true" />
              {t("quality.label")}
            </p>
            <p className="mt-2 text-sm font-semibold">{t("quality.value")}</p>
            <p className="mt-2 text-sm font-medium">{t("quality.tier")}</p>
            <p className="mt-3 text-sm leading-6 text-ink-subtle">{t("quality.meta")}</p>
          </li>
          <li className="mp-panel__card">
            <p className="inline-flex items-center gap-2 text-xs font-medium text-ink-subtle">
              <ShieldCheckIcon className="h-4 w-4" aria-hidden="true" />
              {t("delivery.label")}
            </p>
            <p className="mt-2 text-sm font-medium tabular-nums">{t("delivery.whatsapp")}</p>
            <p className="mt-2 text-sm font-medium tabular-nums">{t("delivery.sms")}</p>
            <p className="mt-3 text-sm leading-6 text-ink-subtle">{t("delivery.meta")}</p>
          </li>
        </ul>
        </div>
      </Container>
    </section>
  );
}
