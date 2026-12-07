"use client";

import { useEffect, useState } from "react";
import { GaugeIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./ai-calls-sections.css";

const CAPS = [5, 10, 15] as const;
const USED = 186;
const PLAN = 500;

export function AiCallsQuotaHealthSection() {
  const t = useTranslations("AiCallsProductPage.quota");
  const [cap, setCap] = useState<(typeof CAPS)[number]>(10);
  const [checking, setChecking] = useState(false);
  const remaining = PLAN - USED;
  const width = `${Math.round((USED / PLAN) * 100)}%`;

  useEffect(() => {
    if (!checking) return;
    const timer = window.setTimeout(() => setChecking(false), 700);
    return () => window.clearTimeout(timer);
  }, [checking]);

  return (
    <section id="ai-calls-quota" className="ac-section border-t border-line" aria-labelledby="ai-calls-quota-title">
      <Container className="section">
        <div className="ac-split">
          <header className="section-intro ac-copy">
            <p className="wa-section-label">
              <GaugeIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="ai-calls-quota-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="ac-widget ac-board">
            <div className="ac-field">
              <span id="ai-calls-cap-label">{t("capLabel")}</span>
              <div className="ac-row" role="radiogroup" aria-labelledby="ai-calls-cap-label">
                {CAPS.map((value) => (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    className={cn("ac-chip", cap === value && "is-on")}
                    aria-checked={cap === value}
                    onClick={() => setCap(value)}
                  >
                    {t("minutes", { count: value })}
                  </button>
                ))}
              </div>
              <p className="ac-kicker">{t("capHint", { count: cap })}</p>
            </div>

            <div className="ac-field">
              <span>{t("usageLabel")}</span>
              <div
                className="ac-meter"
                role="meter"
                aria-label={t("usageLabel")}
                aria-valuemin={0}
                aria-valuemax={PLAN}
                aria-valuenow={USED}
              >
                <span style={{ width }} />
              </div>
              <p className="ac-kicker">
                {t("usage", { used: USED, plan: PLAN, remaining })}
              </p>
            </div>

            <p className={cn("ac-health", checking && "is-checking")} role="status">
              <i aria-hidden="true" />
              {checking ? t("checking") : t("health")}
            </p>
            <button
              type="button"
              className="ac-text-btn"
              onClick={() => setChecking(true)}
              disabled={checking}
            >
              {t("recheck")}
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
