"use client";

import { useState } from "react";
import {
  ActivityIcon,
  ShieldAlertIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";
import "./deliverability-theme.css";

const TABS = ["green", "yellow", "red"] as const;
type TabId = (typeof TABS)[number];

const WINDOWS = ["24h", "7d", "30d"] as const;
const METRIC_KEYS = ["delivery", "bounce", "complaint"] as const;

const HIGHLIGHTS = [
  { key: "isolated" as const, Icon: ShieldCheckIcon },
  { key: "guardrails" as const, Icon: SparklesIcon },
] as const;

/**
 * Interactive domain reputation & deliverability guardrail monitor for the Email platform page.
 */
export function DeliverabilityHealthSection() {
  const t = useTranslations("PlatformEmail.deliverability");
  const [tab, setTab] = useState<TabId>("green");
  const [windowKey, setWindowKey] = useState<(typeof WINDOWS)[number]>("7d");
  const guardrails = t.raw("guardrails") as string[];

  return (
    <section
      id="deliverability"
      className="em-health border-t border-line"
      aria-labelledby="em-health-title"
    >
      <Container className="section">
        <div className="wa-health__layout">
          <div className="section-intro wa-health__copy">
            <p className="wa-section-label">
              <ShieldAlertIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="em-health-title" className="heading-section mt-3 text-balance">
              {t("title")}
            </h2>
            <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>

            <div className="wa-health__highlights">
              {HIGHLIGHTS.map(({ key, Icon }) => (
                <article key={key} className="wa-health__highlight">
                  <span className="wa-health__highlight-icon" aria-hidden="true">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3>{t(`highlights.${key}.title`)}</h3>
                  <p>{t(`highlights.${key}.body`)}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="wa-health__stage">
            <article
              className={cn("wa-health__sim", `is-${tab}`)}
              aria-label={t("sim.label")}
            >
              <header className="wa-health__sim-head">
                <div>
                  <p className="wa-health__sim-kicker">{t("sim.kicker")}</p>
                  <h3 className="wa-health__sim-title">{t("sim.title")}</h3>
                </div>
                <div
                  className="wa-health__seg"
                  role="tablist"
                  aria-label={t("tabsLabel")}
                >
                  {TABS.map((id) => (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={tab === id}
                      className={cn(
                        "wa-health__seg-btn",
                        `is-${id}`,
                        tab === id && "is-on",
                      )}
                      onClick={() => setTab(id)}
                    >
                      {t(`tabs.${id}`)}
                    </button>
                  ))}
                </div>
              </header>

              <div className={cn("wa-health__status", `is-${tab}`)}>
                <div className="wa-health__status-top">
                  <p className="wa-health__status-title">
                    {t(`states.${tab}.title`)}
                  </p>
                  <span className="wa-health__status-code">
                    {t(`states.${tab}.code`)}
                  </span>
                </div>
                <p className="wa-health__status-body">
                  {t(`states.${tab}.body`)}
                </p>
              </div>

              <div className="em-health__metrics-wrap">
                <div className="em-health__metrics-head">
                  <p>
                    <ActivityIcon size={14} aria-hidden="true" />
                    {t("metrics.label")}
                  </p>
                  <div className="em-health__windows" role="group" aria-label={t("metrics.windowLabel")}>
                    {WINDOWS.map((w) => (
                      <button
                        key={w}
                        type="button"
                        className={cn("em-health__win-btn", windowKey === w && "is-on")}
                        onClick={() => setWindowKey(w)}
                      >
                        {t(`metrics.windows.${w}`)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="em-health__metrics-grid">
                  {METRIC_KEYS.map((metric) => (
                    <div key={metric} className="em-health__metric">
                      <span>{t(`metrics.items.${metric}.label`)}</span>
                      <strong>
                        {t(`states.${tab}.metrics.${windowKey}.${metric}`)}
                      </strong>
                      <small>{t(`metrics.items.${metric}.threshold`)}</small>
                    </div>
                  ))}
                </div>
              </div>

              <div className="wa-health__shield">
                <ShieldCheckIcon
                  className="h-5 w-5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="wa-health__shield-title">
                    {t("shield.title")}
                  </p>
                  <p className="wa-health__shield-body">{t("shield.body")}</p>
                </div>
              </div>

              <ul className="wa-health__halt" aria-label={t("guardrailsLabel")}>
                {guardrails.map((item) => (
                  <li key={item} className={cn(tab === "green" && "is-ok")}>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
}
