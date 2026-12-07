"use client";

import { useState } from "react";
import { MegaphoneIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./messaging-panels.css";

type ModeId = "template" | "sms";

const MODES = ["template", "sms"] as const satisfies ReadonlyArray<ModeId>;

export function MessagingCampaignSection() {
  const t = useTranslations("MessagingProductPage.campaign");
  const [mode, setMode] = useState<ModeId>("template");

  return (
    <section
      id="messaging-campaigns"
      className="mp-panel border-t border-line"
      aria-labelledby="messaging-campaigns-title"
    >
      <Container className="section">
        <header className="section-intro mp-panel__header">
          <div>
            <p className="wa-section-label">
              <MegaphoneIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="messaging-campaigns-title" className="heading-section mp-panel__title mt-3">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="mp-panel__board">
          <div className="mp-panel__tabs is-2" role="tablist" aria-label={t("toggleLabel")}>
            {MODES.map((id) => {
              const selected = id === mode;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`messaging-campaign-${id}`}
                  aria-selected={selected}
                  aria-controls="messaging-campaign-panel"
                  className={cn("mp-panel__tab justify-center", selected && "is-on")}
                  onClick={() => setMode(id)}
                >
                  <span className="text-sm font-semibold">{t(`modes.${id}`)}</span>
                </button>
              );
            })}
          </div>

          <div
            id="messaging-campaign-panel"
            role="tabpanel"
            aria-labelledby={`messaging-campaign-${mode}`}
            className="mp-panel__stage"
          >
            <dl className="mp-panel__facts">
              <div className="mp-panel__fact">
                <dt className="mp-panel__kicker text-xs">{t("fields.audience")}</dt>
                <dd className="mt-1 text-sm font-medium">{t(`${mode}.audience`)}</dd>
              </div>
              <div className="mp-panel__fact">
                <dt className="mp-panel__kicker text-xs">{t("fields.schedule")}</dt>
                <dd className="mt-1 text-sm font-medium tabular-nums">{t(`${mode}.schedule`)}</dd>
              </div>
              <div className="mp-panel__fact">
                <dt className="mp-panel__kicker text-xs">{t("fields.status")}</dt>
                <dd className="mt-1 text-sm font-medium tabular-nums">{t(`${mode}.status`)}</dd>
              </div>
            </dl>

            <article className="mp-panel__preview" aria-label={t("fields.preview")}>
              <p className="text-xs font-medium text-ink-subtle">
                {mode === "template" ? t("template.name") : t("sms.kind")}
              </p>
              <p className="mp-panel__bubble text-sm leading-6">{t(`${mode}.body`)}</p>
              {mode === "template" ? (
                <>
                  <p className="text-xs text-ink-subtle">{t("template.vars")}</p>
                  <div className="mp-panel__actions">
                    <span className="mp-panel__chip text-sm font-medium">{t("template.buttonPrimary")}</span>
                    <span className="mp-panel__chip text-sm font-medium">{t("template.buttonSecondary")}</span>
                  </div>
                </>
              ) : (
                <p className="text-xs leading-5 text-ink-subtle">{t("sms.providers")}</p>
              )}
            </article>
          </div>

          <p className="sr-only" aria-live="polite">
            {t(`status.${mode}`)}
          </p>
        </div>
      </Container>
    </section>
  );
}
