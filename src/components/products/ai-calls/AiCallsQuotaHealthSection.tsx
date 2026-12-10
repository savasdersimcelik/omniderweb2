"use client";

import { useEffect, useState } from "react";
import {
  ActivityIcon,
  GaugeIcon,
  PhoneCallIcon,
  TimerIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { IconTile } from "@/components/reui/icon-tile";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import "./ai-calls-sections.css";
import "./ai-calls-quota.css";

const CAPS = [5, 10, 15] as const;
const USED = 186;
const PLAN = 500;

const POINTS = [
  { id: "cap", Icon: PhoneCallIcon, tone: "cap" },
  { id: "usage", Icon: TimerIcon, tone: "usage" },
  { id: "health", Icon: ActivityIcon, tone: "health" },
] as const;

export function AiCallsQuotaHealthSection() {
  const t = useTranslations("AiCallsProductPage.quota");
  const [cap, setCap] = useState<(typeof CAPS)[number]>(10);
  const [checking, setChecking] = useState(false);

  const remaining = PLAN - USED;
  const pct = Math.round((USED / PLAN) * 100);
  const meterTone = pct >= 95 ? "critical" : pct >= 80 ? "warn" : "ok";

  useEffect(() => {
    if (!checking) return;
    const timer = window.setTimeout(() => setChecking(false), 700);
    return () => window.clearTimeout(timer);
  }, [checking]);

  return (
    <section
      id="ai-calls-quota"
      className="ac-section ac-section--quota border-t border-line"
      aria-labelledby="ai-calls-quota-title"
    >
      <Container className="section">
        <div className="ac-quota">
          <div className="ac-quota__copy">
            <header className="section-intro ac-quota__intro">
              <p className="wa-section-label">
                <GaugeIcon aria-hidden="true" />
                {t("eyebrow")}
              </p>
              <h2 id="ai-calls-quota-title" className="heading-section">
                {t("title")}
              </h2>
              <p className="text-body text-pretty">{t("subtitle")}</p>
            </header>

            <ul className="ac-quota__points">
              {POINTS.map(({ id, Icon, tone }) => (
                <li key={id} className="ac-quota__point">
                  <IconTile
                    variant="soft"
                    size="default"
                    aria-hidden="true"
                    className={cn("ac-quota__tile", `is-${tone}`)}
                  >
                    <Icon />
                  </IconTile>
                  <div className="min-w-0">
                    <h3 className="ac-quota__point-title">
                      {t(`points.${id}.title`)}
                    </h3>
                    <p className="ac-quota__point-body text-pretty">
                      {t(`points.${id}.body`)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="ac-quota__panel">
            <article className="ac-quota__usage">
              <div className="ac-quota__usage-head">
                <IconTile
                  variant="soft"
                  size="lg"
                  aria-hidden="true"
                  className="ac-quota__tile is-usage"
                >
                  <TimerIcon />
                </IconTile>
                <div className="min-w-0">
                  <p className="ac-quota__kicker">{t("usageLabel")}</p>
                  <p className="ac-quota__usage-line">
                    <span className="ac-quota__usage-used tabular-nums">
                      {USED}
                    </span>
                    <span className="ac-quota__usage-sep">/</span>
                    <span className="ac-quota__usage-plan tabular-nums">
                      {PLAN}
                    </span>
                  </p>
                </div>
                <Badge
                  variant={
                    meterTone === "critical"
                      ? "destructive-light"
                      : meterTone === "warn"
                        ? "warning-light"
                        : "success-light"
                  }
                  radius="full"
                  className="ac-quota__remain"
                >
                  {t("remainingBadge", { remaining })}
                </Badge>
              </div>

              <div
                className={cn("ac-quota__meter", `is-${meterTone}`)}
                role="meter"
                aria-label={t("usageLabel")}
                aria-valuemin={0}
                aria-valuemax={PLAN}
                aria-valuenow={USED}
              >
                <span style={{ width: `${pct}%` }} />
              </div>

              <p className="ac-quota__hint text-pretty">
                {t("usage", { used: USED, plan: PLAN, remaining })}
              </p>
            </article>

            <article className="ac-quota__cap">
              <div className="ac-quota__cap-head">
                <IconTile
                  variant="soft"
                  size="default"
                  aria-hidden="true"
                  className="ac-quota__tile is-cap"
                >
                  <PhoneCallIcon />
                </IconTile>
                <div className="min-w-0">
                  <p id="ai-calls-cap-label" className="ac-quota__kicker">
                    {t("capLabel")}
                  </p>
                  <p className="ac-quota__cap-hint text-pretty">
                    {t("capHint", { count: cap })}
                  </p>
                </div>
              </div>

              <div
                className="ac-quota__caps"
                role="radiogroup"
                aria-labelledby="ai-calls-cap-label"
              >
                {CAPS.map((value) => {
                  const on = cap === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      role="radio"
                      className={cn("ac-quota__chip", on && "is-on")}
                      aria-checked={on}
                      onClick={() => setCap(value)}
                    >
                      {t("minutes", { count: value })}
                    </button>
                  );
                })}
              </div>
            </article>

            <footer className="ac-quota__health">
              <div className="ac-quota__health-status" role="status">
                <IconTile
                  variant="soft"
                  size="sm"
                  aria-hidden="true"
                  className={cn(
                    "ac-quota__tile is-health",
                    checking && "is-pulse",
                  )}
                >
                  <ActivityIcon />
                </IconTile>
                <div className="min-w-0">
                  <p className="ac-quota__kicker">{t("healthLabel")}</p>
                  <p className="ac-quota__health-text">
                    {checking ? t("checking") : t("health")}
                  </p>
                </div>
                {!checking ? (
                  <Badge variant="success-light" radius="full">
                    {t("live")}
                  </Badge>
                ) : (
                  <Badge variant="primary-light" radius="full">
                    {t("checkingShort")}
                  </Badge>
                )}
              </div>

              <Button
                type="button"
                size="sm"
                variant="outline"
                className="ac-quota__recheck"
                onClick={() => setChecking(true)}
                disabled={checking}
              >
                {t("recheck")}
              </Button>
            </footer>
          </div>
        </div>
      </Container>
    </section>
  );
}
