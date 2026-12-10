"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { ChartColumnIcon, UsersIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { cn } from "@/lib/utils";

import "./campaigns-sections.css";
import "./campaigns-runs.css";

const STAGES = [
  { id: "pending", count: 1480, share: 1 },
  { id: "sent", count: 1462, share: 0.988 },
  { id: "delivered", count: 1390, share: 0.939 },
  { id: "read", count: 980, share: 0.662 },
  { id: "replied", count: 214, share: 0.145 },
  { id: "clicks", count: 86, share: 0.058 },
  { id: "failed", count: 18, share: 0.012 },
] as const;

type StageId = (typeof STAGES)[number]["id"];

const RATES = ["delivery", "read", "reply"] as const;

const STAGE_BADGE = {
  pending: "outline",
  sent: "primary-light",
  delivered: "info-light",
  read: "success-light",
  replied: "success-light",
  clicks: "warning-light",
  failed: "destructive-light",
} as const;

/** Demo contacts keyed by funnel stage for drill-down */
const PEOPLE_BY_STAGE: Record<StageId, readonly string[]> = {
  pending: ["p1", "p2", "p3", "p4", "p5"],
  sent: ["p1", "p2", "p3", "p4", "p5"],
  delivered: ["p1", "p2", "p3", "p4", "p5"],
  read: ["p1", "p2", "p3", "p4", "p5"],
  replied: ["p1", "p2", "p3", "p4", "p5"],
  clicks: ["p1", "p2", "p3", "p4", "p5"],
  failed: ["p1", "p2", "p3", "p4", "p5"],
};

function dropOffPercent(prev: number, next: number) {
  if (prev <= 0) return 0;
  return Math.round(((prev - next) / prev) * 100);
}

export function CampaignsRunAnalyticsSection() {
  const t = useTranslations("CampaignsProductPage.runs");
  const [stage, setStage] = useState<StageId>("replied");

  const people = PEOPLE_BY_STAGE[stage];

  const dropLabels = useMemo(() => {
    const map: Partial<Record<StageId, number>> = {};
    for (let i = 1; i < STAGES.length; i += 1) {
      const prev = STAGES[i - 1];
      const curr = STAGES[i];
      if (curr.id === "failed") continue;
      map[curr.id] = dropOffPercent(prev.count, curr.count);
    }
    return map;
  }, []);

  return (
    <section
      id="campaigns-runs"
      className="cp-section cp-section--runs border-t border-line"
      aria-labelledby="campaigns-runs-title"
    >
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

          <div className="cp-widget cp-runs" aria-label={t("widgetLabel")}>
            <div className="cp-runs-meta">
              <div>
                <strong>{t("runTitle")}</strong>
                <p>{t("runMeta")}</p>
              </div>
              <Badge variant="success-light" radius="full">
                {t("runStatus")}
              </Badge>
            </div>

            <ul className="cp-runs-rates" aria-label={t("ratesLabel")}>
              {RATES.map((id) => (
                <li key={id}>
                  <span>{t(`rates.${id}.label`)}</span>
                  <strong>{t(`rates.${id}.value`)}</strong>
                </li>
              ))}
            </ul>

            <div className="cp-runs-body">
              <div
                className="cp-runs-funnel"
                role="listbox"
                aria-label={t("funnelLabel")}
                aria-activedescendant={`cp-runs-stage-${stage}`}
              >
                {STAGES.map((item, index) => {
                  const on = stage === item.id;
                  const drop = dropLabels[item.id];
                  return (
                    <button
                      key={item.id}
                      id={`cp-runs-stage-${item.id}`}
                      type="button"
                      role="option"
                      aria-selected={on}
                      className={cn(
                        "cp-runs-stage",
                        item.id === "failed" && "is-failed",
                        on && "is-on",
                      )}
                      onClick={() => setStage(item.id)}
                    >
                      <span className="cp-runs-stage__label">
                        <em>{t(`stages.${item.id}`)}</em>
                        {drop != null && index > 0 ? (
                          <span className="cp-runs-stage__drop">
                            {t("dropOff", { value: drop })}
                          </span>
                        ) : null}
                      </span>
                      <strong>{t(`counts.${item.id}`)}</strong>
                      <i aria-hidden="true">
                        <b
                          style={{ "--p": item.share } as CSSProperties}
                        />
                      </i>
                    </button>
                  );
                })}
              </div>

              <div
                key={stage}
                className="cp-runs-people motion-reduce:animate-none"
              >
                <div className="cp-runs-people__head">
                  <div>
                    <strong>
                      <UsersIcon aria-hidden="true" />
                      {t("peopleLabel")}
                    </strong>
                    <p>{t(`details.${stage}`)}</p>
                  </div>
                  <Badge variant={STAGE_BADGE[stage]} radius="full">
                    {t(`stages.${stage}`)}
                  </Badge>
                </div>

                <ul className="cp-runs-list">
                  {people.map((id) => {
                    const failed = stage === "failed";
                    return (
                      <li key={id} className={cn(failed && "is-failed")}>
                        <span
                          className="cp-runs-list__avatar"
                          aria-hidden="true"
                        >
                          {t(`people.${stage}.${id}.initials`)}
                        </span>
                        <span className="cp-runs-list__meta">
                          <strong>{t(`people.${stage}.${id}.name`)}</strong>
                          <em>{t(`people.${stage}.${id}.detail`)}</em>
                        </span>
                        {failed ? (
                          <code>{t(`people.${stage}.${id}.error`)}</code>
                        ) : (
                          <Badge
                            variant={STAGE_BADGE[stage]}
                            radius="full"
                          >
                            {t(`stages.${stage}`)}
                          </Badge>
                        )}
                      </li>
                    );
                  })}
                </ul>

                <p className="cp-runs-hint">
                  {t("drillHint", {
                    stage: t(`stages.${stage}`),
                    count: t(`counts.${stage}`),
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
