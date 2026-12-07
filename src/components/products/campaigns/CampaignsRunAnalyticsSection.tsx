"use client";

import { useState, type CSSProperties } from "react";
import { ChartColumnIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./campaigns-sections.css";

const STAGES = [
  { id: "pending", share: 1 },
  { id: "sent", share: 0.99 },
  { id: "delivered", share: 0.94 },
  { id: "read", share: 0.66 },
  { id: "replied", share: 0.14 },
  { id: "clicks", share: 0.06 },
] as const;

const PEOPLE = ["ayse", "mehmet", "elif"] as const;

type StageId = (typeof STAGES)[number]["id"];

export function CampaignsRunAnalyticsSection() {
  const t = useTranslations("CampaignsProductPage.runs");
  const [stage, setStage] = useState<StageId>("replied");

  return (
    <section id="campaigns-runs" className="cp-section border-t border-line" aria-labelledby="campaigns-runs-title">
      <Container className="section">
        <div className="cp-stack">
          <header className="section-intro cp-copy">
            <p className="wa-section-label">
              <ChartColumnIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="campaigns-runs-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="cp-widget cp-board">
            <div className="cp-funnel" role="group" aria-label={t("funnelLabel")}>
              {STAGES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={cn("cp-metric", stage === item.id && "is-on")}
                  aria-pressed={stage === item.id}
                  onClick={() => setStage(item.id)}
                >
                  <span>{t(`stages.${item.id}`)}</span>
                  <strong>{t(`counts.${item.id}`)}</strong>
                  <i aria-hidden="true">
                    <b style={{ "--p": item.share } as CSSProperties} />
                  </i>
                </button>
              ))}
            </div>
            <p className="cp-detail">{t(`details.${stage}`)}</p>
            <p className="cp-kicker">{t("peopleLabel")}</p>
            <ul className="cp-people">
              {PEOPLE.map((id) => {
                const failed = id === "elif";
                return (
                  <li key={id}>
                    <strong>{t(`people.${id}.name`)}</strong>
                    <span className={cn("cp-status", failed && "is-failed")}>
                      {t(`people.${id}.status`)}
                    </span>
                    {failed ? <code>{t(`people.${id}.error`)}</code> : null}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
