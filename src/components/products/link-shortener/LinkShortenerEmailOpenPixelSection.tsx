"use client";

import { useState } from "react";
import { MailIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./link-shortener-sections.css";

const STEPS = [
  { id: "sent", width: "100%" },
  { id: "opened", width: "65%" },
  { id: "clicked", width: "26%" },
  { id: "repeat", width: "8%" },
] as const;

type StepId = (typeof STEPS)[number]["id"];

export function LinkShortenerEmailOpenPixelSection() {
  const t = useTranslations("LinkShortenerProductPage.pixel");
  const [step, setStep] = useState<StepId>("opened");

  return (
    <section
      id="link-shortener-pixel"
      className="ls-section border-t border-line"
      aria-labelledby="link-shortener-pixel-title"
    >
      <Container className="section">
        <div className="ls-split ls-split--widget-lead">
          <header className="section-intro ls-copy">
            <p className="wa-section-label">
              <MailIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="link-shortener-pixel-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="ls-widget ls-board">
            <ul className="ls-funnel" aria-label={t("funnelLabel")}>
              {STEPS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className={cn(step === item.id && "is-on")}
                    aria-pressed={step === item.id}
                    onClick={() => setStep(item.id)}
                  >
                    <span>
                      {t(`steps.${item.id}.label`)}
                      <small className="tabular-nums">{t(`steps.${item.id}.count`)}</small>
                    </span>
                    <span className="ls-meter" aria-hidden="true">
                      <span style={{ width: item.width }} />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="ls-note">{t(`steps.${step}.detail`)}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
