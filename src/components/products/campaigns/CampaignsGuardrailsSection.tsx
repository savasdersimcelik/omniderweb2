"use client";

import { useState, type CSSProperties } from "react";
import { ShieldCheckIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./campaigns-sections.css";

const STEPS = ["inactive", "active", "resume"] as const;
type StepId = (typeof STEPS)[number];

export function CampaignsGuardrailsSection() {
  const t = useTranslations("CampaignsProductPage.guard");
  const [step, setStep] = useState<StepId>("resume");
  const used = step === "inactive" ? 0.18 : 0.92;

  return (
    <section id="campaigns-guard" className="cp-section border-t border-line" aria-labelledby="campaigns-guard-title">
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
          </header>

          <div className="cp-widget cp-board">
            <div className="cp-limit">
              <div className="cp-limit__top">
                <span>{t("limitLabel")}</span>
                <b>{step === "inactive" ? t("limitPaused") : t("limitValue")}</b>
              </div>
              <div
                className="cp-limit__track"
                role="meter"
                aria-valuemin={0}
                aria-valuemax={2000}
                aria-valuenow={step === "inactive" ? 360 : 1840}
                aria-label={t("limitLabel")}
              >
                <span className="cp-limit__fill" style={{ "--p": used } as CSSProperties} />
              </div>
              <p className="cp-detail">{t("limitHint")}</p>
            </div>
            <p className="cp-quality">
              <i aria-hidden="true" />
              {t("quality")}
            </p>
            <div className="cp-choices" role="radiogroup" aria-label={t("stepsLabel")}>
              {STEPS.map((id) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  className={cn("cp-step", step === id && "is-on")}
                  aria-checked={step === id}
                  onClick={() => setStep(id)}
                >
                  <strong>{t(`steps.${id}`)}</strong>
                  <span>{t(`stepHints.${id}`)}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
