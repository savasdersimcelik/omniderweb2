"use client";

import { useEffect, useState } from "react";
import { SparklesIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { BorderBeam } from "@/components/ui/border-beam";
import { cn } from "@/lib/utils";

import "./appointments-sections.css";

const STEPS = ["ask", "offer", "guide", "booked"] as const;

export function AppointmentsAiBookingSection() {
  const t = useTranslations("AppointmentsProductPage.ai");
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [duplicate, setDuplicate] = useState(false);
  const active = STEPS[step] ?? "ask";

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || paused) return;
    const timer = window.setInterval(() => {
      setStep((current) => (current + 1) % STEPS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section id="appointments-ai" className="ap-section border-t border-line" aria-labelledby="appointments-ai-title">
      <Container className="section">
        <div
          className="ap-split"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <header className="section-intro ap-copy">
            <p className="wa-section-label">
              <SparklesIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="appointments-ai-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="ap-widget ap-board ap-chat">
            <BorderBeam
              className="motion-reduce:hidden"
              size={80}
              duration={8}
              colorFrom="#6366f1"
              colorTo="#4f46e5"
            />
            <div className="ap-steps" role="tablist" aria-label={t("stepsLabel")}>
              {STEPS.map((id, index) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active === id}
                  onClick={() => setStep(index)}
                >
                  {t(`steps.${id}`)}
                </button>
              ))}
            </div>

            <div className="ap-chat__log" aria-live="polite">
              {STEPS.map((id, index) => {
                const shown = index <= step;
                return (
                  <article
                    key={id}
                    className={cn(
                      "ap-bubble",
                      id === "ask" ? "ap-bubble--user" : "ap-bubble--ai",
                      !shown && "is-pending",
                    )}
                    aria-hidden={!shown}
                  >
                    <span>{id === "ask" ? t("customer") : t("assistant")}</span>
                    <p>{t(`lines.${id}`)}</p>
                  </article>
                );
              })}
            </div>

            <button
              type="button"
              className="ap-switch"
              role="switch"
              aria-checked={duplicate}
              onClick={() => setDuplicate((value) => !value)}
            >
              <span className="ap-switch__copy">
                <strong>{t("duplicateLabel")}</strong>
                <span>{duplicate ? t("duplicateOn") : t("duplicateOff")}</span>
              </span>
              <i aria-hidden="true" />
            </button>

            {duplicate ? <p className="ap-note">{t("duplicateWarning")}</p> : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
