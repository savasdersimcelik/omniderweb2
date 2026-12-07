"use client";

import { useEffect, useState } from "react";
import { LayersIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { cn } from "@/lib/utils";

import "./messaging-panels.css";

type ModeId = "whatsapp" | "telegram" | "social" | "site";
type Step = { title: string; body: string };

const MODES = [
  { id: "whatsapp", icon: "whatsapp-business" },
  { id: "telegram", icon: "telegram" },
  { id: "social", icon: "instagram" },
  { id: "site", icon: "webchat" },
] as const satisfies ReadonlyArray<{ id: ModeId; icon: string }>;

export function MessagingConnectSection() {
  const t = useTranslations("MessagingProductPage.connect");
  const [mode, setMode] = useState<ModeId>("whatsapp");
  const [stepIndex, setStepIndex] = useState(0);
  const steps = t.raw(`steps.${mode}`) as Step[];
  const sourceIcon = MODES.find((item) => item.id === mode)?.icon ?? "whatsapp-business";

  useEffect(() => {
    setStepIndex(0);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const id = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % Math.max(steps.length, 1));
    }, 2200);
    return () => window.clearInterval(id);
  }, [mode, steps.length]);

  return (
    <section
      id="messaging-connect"
      className="mp-panel border-t border-line"
      aria-labelledby="messaging-connect-title"
    >
      <Container className="section">
        <header className="section-intro mp-panel__header">
          <div>
            <p className="wa-section-label">
              <LayersIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="messaging-connect-title" className="heading-section mp-panel__title mt-3">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="mp-panel__board">
          <div
            className="mp-panel__tabs is-4"
            role="tablist"
            aria-label={t("toggleLabel")}
          >
            {MODES.map((item) => {
              const selected = item.id === mode;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`messaging-connect-${item.id}`}
                  aria-selected={selected}
                  aria-controls="messaging-connect-panel"
                  className={cn("mp-panel__tab", selected && "is-on")}
                  onClick={() => setMode(item.id)}
                >
                  <span className="flex shrink-0" aria-hidden="true">
                    <PlatformIcon name={item.icon} size={16} frameClassName="h-5 w-5" />
                  </span>
                  <span className="mp-panel__tab-copy">
                    <strong className="mp-panel__tab-label text-sm font-semibold">
                      {t(`modes.${item.id}.label`)}
                    </strong>
                    <span className="mt-0.5 block truncate text-xs text-ink-subtle">
                      {t(`modes.${item.id}.hint`)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="messaging-connect-panel"
            role="tabpanel"
            aria-labelledby={`messaging-connect-${mode}`}
            className="mp-connect__widget"
          >
            <div className="wa-connect__steps">
              <p className="wa-connect__label">{t("stepsLabel")}</p>
              <ol className="wa-connect__list">
                {steps.map((step, index) => (
                  <li
                    key={`${mode}-${step.title}`}
                    className={cn(
                      "wa-connect__step",
                      index === stepIndex && "is-active",
                      index < stepIndex && "is-done",
                    )}
                  >
                    <span className="wa-connect__num">{index + 1}</span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink">{step.title}</p>
                      <p className="mt-1 text-sm leading-6 text-ink-subtle">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="wa-connect__visual mp-connect__visual" aria-hidden="true">
              <div className="wa-connect__flow">
                <div className="wa-connect__node">
                  <PlatformIcon name={sourceIcon} size={28} frameClassName="h-7 w-7" />
                  <span>{t(`visual.${mode}.source`)}</span>
                </div>
                <span className="wa-connect__bridge">{t(`visual.${mode}.bridge`)}</span>
                <div className="wa-connect__node">
                  <span className="wa-connect__mark">O</span>
                  <span>{t("visual.inbox")}</span>
                </div>
                <p className="wa-connect__bubble">{t(`visual.${mode}.message`)}</p>
              </div>
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            {t(`status.${mode}`)}
          </p>
        </div>
      </Container>
    </section>
  );
}
