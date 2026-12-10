"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Image from "next/image";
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

const METRICS: Record<
  ScenarioId,
  {
    channelUsed: number;
    channelMax: number;
    channelTone: "ok" | "warn" | "crit";
  }
> = {
  ceiling: { channelUsed: 1840, channelMax: 2000, channelTone: "warn" },
  inactive: { channelUsed: 360, channelMax: 2000, channelTone: "ok" },
  quota: { channelUsed: 2000, channelMax: 2000, channelTone: "crit" },
  resume: { channelUsed: 640, channelMax: 2000, channelTone: "ok" },
};

function formatCount(n: number, locale: string) {
  return new Intl.NumberFormat(locale).format(n);
}

export function CampaignsGuardrailsSection() {
  const t = useTranslations("CampaignsProductPage.guard");
  const [scenario, setScenario] = useState<ScenarioId>("resume");
  const metrics = METRICS[scenario];
  const locale = t("localeTag");

  const channelRatio = metrics.channelUsed / metrics.channelMax;
  const channelLabel = useMemo(
    () =>
      `${formatCount(metrics.channelUsed, locale)} / ${formatCount(metrics.channelMax, locale)}`,
    [locale, metrics.channelMax, metrics.channelUsed],
  );

  return (
    <section
      id="campaigns-guard"
      className="cp-section cp-section--guardrails border-t border-line"
      aria-labelledby="campaigns-guard-title"
    >
      <Container className="section">
        <div className="cp-split cp-split--widget-lead">
          <header className="section-intro cp-copy">
            <p className="wa-section-label">
              <ShieldCheckIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="campaigns-guard-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>

            <div
              className="cp-guard-scenarios w-full pt-1"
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

            <div className="cp-guard-footer w-full">
              <p className="cp-guard-quality">
                <i aria-hidden="true" />
                {t("quality")}
              </p>
              <p className="cp-guard-detail">{t(`scenarios.${scenario}.detail`)}</p>
            </div>
          </header>

          <article
            className="cp-widget cp-visual-frame"
            aria-label={t("widgetLabel")}
          >
            <Image
              src="/images/products/campaigns/guardrails-protection.jpg"
              alt={t("widgetLabel")}
              width={1200}
              height={900}
              className="w-full object-cover"
            />
            <div className="cp-visual-overlay">
              <div className="flex w-full flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <strong className="block text-sm font-semibold">
                    {t(`scenarios.${scenario}.panelTitle`)}
                  </strong>
                  <span className="block text-xs text-(--cp-muted)">
                    {t(`scenarios.${scenario}.queue`)}
                  </span>
                </div>
                <Badge variant={STATUS_BADGE[scenario]} radius="full">
                  {t(`scenarios.${scenario}.status`)}
                </Badge>
              </div>

              <div className="cp-guard-meter w-full">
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
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
