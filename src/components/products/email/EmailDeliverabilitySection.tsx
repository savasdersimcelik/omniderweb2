"use client";

import { useEffect, useState } from "react";
import {
  CheckIcon,
  CopyIcon,
  GaugeIcon,
  ShieldCheckIcon,
  ShieldEllipsisIcon,
  TimerResetIcon,
  UnplugIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./email-deliverability.css";

type ModeId = "dns" | "reputation";

const MODES = ["dns", "reputation"] as const satisfies ReadonlyArray<ModeId>;
const RECORDS = ["dkim", "spf", "mailfrom", "dmarc"] as const;
const GUARDS = ["pool", "rate", "bounce", "complaint"] as const;
const POINTS = [
  { id: "dns", Icon: CopyIcon },
  { id: "tenant", Icon: ShieldEllipsisIcon },
  { id: "rate", Icon: TimerResetIcon },
  { id: "loop", Icon: UnplugIcon },
] as const;

export function EmailDeliverabilitySection() {
  const t = useTranslations("EmailProductPage.deliverability");
  const [mode, setMode] = useState<ModeId>("dns");
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(null), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  async function copyRecord(id: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
    } catch {
      setCopied(null);
    }
  }

  return (
    <section
      id="email-deliverability"
      className="ep-deliver border-t border-line"
      aria-labelledby="email-deliverability-title"
    >
      <Container className="section">
        <header className="section-intro ep-deliver__header">
          <div>
            <p className="wa-section-label">
              <ShieldCheckIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2
              id="email-deliverability-title"
              className="heading-section ep-deliver__title mt-3"
            >
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="ep-deliver__board">
          <div className="ep-deliver__modes" role="tablist" aria-label={t("eyebrow")}>
            {MODES.map((id) => {
              const selected = id === mode;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`email-deliver-${id}`}
                  aria-selected={selected}
                  aria-controls="email-deliver-panel"
                  className={cn("ep-deliver__mode", selected && "is-on")}
                  onClick={() => setMode(id)}
                >
                  {id === "reputation" ? (
                    <GaugeIcon aria-hidden="true" />
                  ) : (
                    <ShieldCheckIcon aria-hidden="true" />
                  )}
                  {t(`modes.${id}`)}
                </button>
              );
            })}
          </div>

          <div
            id="email-deliver-panel"
            role="tabpanel"
            aria-labelledby={`email-deliver-${mode}`}
            className="ep-deliver__panel"
          >
            {mode === "dns" ? (
              <>
                <p className="ep-deliver__domain">{t("domain")}</p>
                <ul className="ep-deliver__records">
                  {RECORDS.map((id) => {
                    const host = t(`dns.${id}.host`);
                    return (
                      <li key={id} className="ep-deliver__record">
                        <div className="min-w-0">
                          <p className="ep-deliver__kicker">{t(`dns.${id}.name`)}</p>
                          <p className="ep-deliver__host">{host}</p>
                          <p className="ep-deliver__meta">{t(`dns.${id}.value`)}</p>
                        </div>
                        <div className="ep-deliver__record-side">
                          <span className="ep-deliver__badge">
                            <CheckIcon aria-hidden="true" />
                            {t("verified")}
                          </span>
                          <button
                            type="button"
                            className="ep-deliver__copy"
                            aria-label={
                              copied === id ? t("copied") : t("copy", { name: t(`dns.${id}.name`) })
                            }
                            onClick={() => copyRecord(id, host)}
                          >
                            {copied === id ? (
                              <CheckIcon aria-hidden="true" />
                            ) : (
                              <CopyIcon aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </>
            ) : (
              <ul className="ep-deliver__guards">
                {GUARDS.map((id) => (
                  <li key={id} className="ep-deliver__guard">
                    <p className="ep-deliver__kicker">{t(`reputation.${id}.label`)}</p>
                    <p className="ep-deliver__value">{t(`reputation.${id}.value`)}</p>
                    <p className="ep-deliver__meta">{t(`reputation.${id}.meta`)}</p>
                    {id === "rate" ? (
                      <div
                        className="ep-deliver__meter"
                        role="progressbar"
                        aria-valuenow={42}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={t("reputation.rate.label")}
                      >
                        <span />
                      </div>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <p className="sr-only" aria-live="polite">
            {copied ? t("copied") : t(`status.${mode}`)}
          </p>
        </div>

        <ul className="ep-deliver__points">
          {POINTS.map(({ id, Icon }) => (
            <li key={id}>
              <Icon aria-hidden="true" />
              <h3>{t(`points.${id}.title`)}</h3>
              <p>{t(`points.${id}.body`)}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
