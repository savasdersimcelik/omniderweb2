"use client";

import { useState } from "react";
import { CalendarClockIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./campaigns-sections.css";

const MODES = ["monthly_days", "weekly_days", "every_x_days", "scheduled_templates"] as const;
const RUNS = ["first", "second", "third"] as const;

type ModeId = (typeof MODES)[number];

export function CampaignsRecurrenceSection() {
  const t = useTranslations("CampaignsProductPage.recurrence");
  const [mode, setMode] = useState<ModeId>("monthly_days");

  return (
    <section id="campaigns-recurrence" className="cp-section border-t border-line" aria-labelledby="campaigns-recurrence-title">
      <Container className="section">
        <div className="cp-stack">
          <header className="section-intro cp-copy">
            <p className="wa-section-label">
              <CalendarClockIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="campaigns-recurrence-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="cp-widget cp-board">
            <div className="cp-modes" role="tablist" aria-label={t("modesLabel")}>
              {MODES.map((id) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  className={cn("cp-mode", mode === id && "is-on")}
                  aria-selected={mode === id}
                  onClick={() => setMode(id)}
                >
                  {t(`modes.${id}`)}
                </button>
              ))}
            </div>
            <p className="cp-detail">{t(`details.${mode}`)}</p>
            <div className="cp-meta-row">
              <span className="cp-pill">{t("timezone")}</span>
              <span className="cp-pill">{t("endDate")}</span>
            </div>
            <p className="cp-kicker">{t("upcoming")}</p>
            <ol className="cp-timeline">
              {RUNS.map((id) => (
                <li key={id}>
                  <time dateTime={t(`runs.${id}.iso`)}>{t(`runs.${id}.when`)}</time>
                  <strong>{t(`runs.${id}.name`)}</strong>
                  <span>{t(`runs.${id}.channel`)}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
