"use client";

import { useMemo, useState, type CSSProperties } from "react";
import {
  GaugeIcon,
  PauseCircleIcon,
  PlayCircleIcon,
  ShieldCheckIcon,
  WifiOffIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { cn } from "@/lib/utils";

import "./campaigns-sections.css";
import "./campaigns-guardrails.css";

const SCENARIOS = ["ceiling", "inactive", "quota", "resume"] as const;
type ScenarioId = (typeof SCENARIOS)[number];

const SCENARIO_ICON = {
  ceiling: GaugeIcon,
  inactive: WifiOffIcon,
  quota: PauseCircleIcon,
  resume: PlayCircleIcon,
} as const;

const STATUS_BADGE = {
  ceiling: "warning-light",
  inactive: "destructive-light",
  quota: "destructive-light",
  resume: "success-light",
} as const;

const TIMELINE = ["send", "halt", "recover", "continue"] as const;
type TimelineId = (typeof TIMELINE)[number];

/** Which timeline nodes are done / live / pending per scenario */
const TIMELINE_STATE: Record<
  ScenarioId,
  Record<TimelineId, "done" | "live" | "todo">
> = {
  ceiling: {
    send: "done",
    halt: "live",
    recover: "todo",
    continue: "todo",
  },
  inactive: {
    send: "done",
    halt: "live",
    recover: "todo",
    continue: "todo",
  },
  quota: {
    send: "done",
    halt: "live",
    recover: "todo",
    continue: "todo",
  },
  resume: {
    send: "done",
    halt: "done",
    recover: "done",
    continue: "live",
  },
};

const METRICS: Record<
  ScenarioId,
  {
    channelUsed: number;
    channelMax: number;
    bulkUsed: number;
    bulkMax: number;
    channelTone: "ok" | "warn" | "crit";
    bulkTone: "ok" | "warn" | "crit";
  }
> = {
  ceiling: {
    channelUsed: 1840,
    channelMax: 2000,
    bulkUsed: 4200,
    bulkMax: 10000,
    channelTone: "warn",
    bulkTone: "ok",
  },
  inactive: {
    channelUsed: 360,
    channelMax: 2000,
    bulkUsed: 1800,
    bulkMax: 10000,
    channelTone: "ok",
    bulkTone: "ok",
  },
  quota: {
    channelUsed: 920,
    channelMax: 2000,
    bulkUsed: 10000,
    bulkMax: 10000,
    channelTone: "ok",
    bulkTone: "crit",
  },
  resume: {
    channelUsed: 640,
    channelMax: 2000,
    bulkUsed: 5100,
    bulkMax: 10000,
    channelTone: "ok",
    bulkTone: "ok",
  },
};

function formatCount(n: number, locale: string) {
  return new Intl.NumberFormat(locale).format(n);
}

export function CampaignsGuardrailsSection() {
  const t = useTranslations("CampaignsProductPage.guard");
  const [scenario, setScenario] = useState<ScenarioId>("resume");
  const metrics = METRICS[scenario];
  const states = TIMELINE_STATE[scenario];
  const locale = t("localeTag");

  const channelRatio = metrics.channelUsed / metrics.channelMax;
  const bulkRatio = metrics.bulkUsed / metrics.bulkMax;

  const channelLabel = useMemo(
    () =>
      `${formatCount(metrics.channelUsed, locale)} / ${formatCount(metrics.channelMax, locale)}`,
    [locale, metrics.channelMax, metrics.channelUsed],
  );
  const bulkLabel = useMemo(
    () =>
      `${formatCount(metrics.bulkUsed, locale)} / ${formatCount(metrics.bulkMax, locale)}`,
    [locale, metrics.bulkMax, metrics.bulkUsed],
  );

  return (
    <section
      id="campaigns-guard"
      className="cp-section border-t border-line"
      aria-labelledby="campaigns-guard-title"
    >
      <Container className="section">
        <div className="cp-stack">
          <header className="section-intro cp-copy">
            <p className="wa-section-label">
              <ShieldCheckIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="campaigns-guard-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="cp-widget cp-guard" aria-label={t("widgetLabel")}>
            <div
              className="cp-guard-scenarios"
              role="radiogroup"
              aria-label={t("scenariosLabel")}
            >
              {SCENARIOS.map((id) => {
                const Icon = SCENARIO_ICON[id];
                const active = scenario === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    className={cn("cp-guard-scenario", active && "is-on")}
                    onClick={() => setScenario(id)}
                  >
                    <Icon aria-hidden="true" />
                    <span>
                      <strong>{t(`scenarios.${id}.tab`)}</strong>
                      <em>{t(`scenarios.${id}.hint`)}</em>
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              key={scenario}
              className="cp-guard-board motion-reduce:animate-none"
            >
              <div className="cp-guard-board__head">
                <div>
                  <strong>{t(`scenarios.${scenario}.panelTitle`)}</strong>
                  <p>{t(`scenarios.${scenario}.panelHint`)}</p>
                </div>
                <Badge variant={STATUS_BADGE[scenario]} radius="full">
                  {t(`scenarios.${scenario}.status`)}
                </Badge>
              </div>

              <div className="cp-guard-meters">
                <div className="cp-guard-meter">
                  <div className="cp-guard-meter__top">
                    <span>{t("channelLimit")}</span>
                    <b>{channelLabel}</b>
                  </div>
                  <div
                    className={cn(
                      "cp-guard-meter__track",
                      `is-${metrics.channelTone}`,
                    )}
                    role="meter"
                    aria-valuemin={0}
                    aria-valuemax={metrics.channelMax}
                    aria-valuenow={metrics.channelUsed}
                    aria-label={t("channelLimit")}
                  >
                    <span
                      className="cp-guard-meter__fill"
                      style={{ "--p": channelRatio } as CSSProperties}
                    />
                  </div>
                </div>
                <div className="cp-guard-meter">
                  <div className="cp-guard-meter__top">
                    <span>{t("bulkQuota")}</span>
                    <b>{bulkLabel}</b>
                  </div>
                  <div
                    className={cn(
                      "cp-guard-meter__track",
                      `is-${metrics.bulkTone}`,
                    )}
                    role="meter"
                    aria-valuemin={0}
                    aria-valuemax={metrics.bulkMax}
                    aria-valuenow={metrics.bulkUsed}
                    aria-label={t("bulkQuota")}
                  >
                    <span
                      className="cp-guard-meter__fill"
                      style={{ "--p": bulkRatio } as CSSProperties}
                    />
                  </div>
                </div>
              </div>

              <ol className="cp-guard-timeline" aria-label={t("timelineLabel")}>
                {TIMELINE.map((id, index) => {
                  const state = states[id];
                  return (
                    <li
                      key={id}
                      className={cn(
                        "cp-guard-timeline__step",
                        `is-${state}`,
                      )}
                    >
                      {index > 0 ? (
                        <span
                          className="cp-guard-timeline__rail"
                          aria-hidden="true"
                        />
                      ) : null}
                      <span
                        className="cp-guard-timeline__dot"
                        aria-hidden="true"
                      />
                      <span>
                        <strong>{t(`timeline.${id}.title`)}</strong>
                        <em>{t(`scenarios.${scenario}.timeline.${id}`)}</em>
                      </span>
                    </li>
                  );
                })}
              </ol>

              <div className="cp-guard-queue">
                <span>{t("queueLabel")}</span>
                <strong>{t(`scenarios.${scenario}.queue`)}</strong>
              </div>

              <div className="cp-guard-footer">
                <p className="cp-guard-quality">
                  <i aria-hidden="true" />
                  {t("quality")}
                </p>
                <p className="cp-guard-detail">
                  {t(`scenarios.${scenario}.detail`)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
