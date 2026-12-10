"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  CalendarCheckIcon,
  CalendarClockIcon,
  ListOrderedIcon,
  MessageSquareIcon,
  SparklesIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { IconTile } from "@/components/reui/icon-tile";
import { cn } from "@/lib/utils";

import "./appointments-sections.css";
import "./appointments-ai-booking.css";

const STEPS = [
  { id: "ask", Icon: MessageSquareIcon },
  { id: "offer", Icon: CalendarClockIcon },
  { id: "guide", Icon: ListOrderedIcon },
  { id: "booked", Icon: CalendarCheckIcon },
] as const;

export function AppointmentsAiBookingSection() {
  const t = useTranslations("AppointmentsProductPage.ai");
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  const active = STEPS[step]?.id ?? "ask";

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || paused) return;
    const timer = window.setInterval(() => {
      setStep((current) => (current + 1) % STEPS.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      id="appointments-ai"
      className="ap-section ap-section--ai border-t border-line"
      aria-labelledby="appointments-ai-title"
    >
      <Container className="section">
        <div
          className="ap-ai motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="ap-ai__copy">
            <header className="section-intro ap-ai__intro">
              <p className="wa-section-label">
                <SparklesIcon aria-hidden="true" />
                {t("eyebrow")}
              </p>
              <h2 id="appointments-ai-title" className="heading-section">
                {t("title")}
              </h2>
              <p className="text-body text-pretty">{t("subtitle")}</p>
            </header>

            <div
              className="ap-ai__stages"
              role="tablist"
              aria-label={t("stepsLabel")}
            >
              {STEPS.map(({ id, Icon }, index) => {
                const selected = active === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    id={`appointments-ai-${id}`}
                    aria-selected={selected}
                    aria-controls="appointments-ai-panel"
                    className={cn("ap-ai__stage", selected && "is-on")}
                    onClick={() => {
                      setStep(index);
                      setPaused(true);
                    }}
                  >
                    <span className="ap-ai__stage-index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <IconTile
                      variant={selected ? "elevated" : "soft"}
                      size="sm"
                      aria-hidden="true"
                      className="ap-ai__stage-tile"
                    >
                      <Icon />
                    </IconTile>
                    <span className="min-w-0">
                      <span className="ap-ai__stage-name">
                        {t(`steps.${id}`)}
                      </span>
                      <span className="ap-ai__stage-copy">
                        {t(`stageCopy.${id}`)}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <article
            id="appointments-ai-panel"
            role="tabpanel"
            aria-labelledby={`appointments-ai-${active}`}
            className="ap-visual-frame flex flex-col justify-between"
            aria-label={t("previewLabel")}
          >
            <div className="relative flex-1">
              <Image
                src="/images/products/appointments/ai-booking-scene.jpg"
                alt={t("previewTitle")}
                width={1200}
                height={900}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-4 bottom-4 flex flex-col gap-2 sm:inset-x-5 sm:bottom-5">
                <div className="w-fit max-w-xs rounded-2xl border border-white/60 bg-white/92 px-3.5 py-2.5 shadow-lg backdrop-blur-md dark:border-slate-700/60 dark:bg-slate-900/90">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-violet-600 dark:text-violet-400">
                    {active === "ask" ? t("customer") : t("assistant")}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-800 dark:text-slate-100">
                    {t(`lines.${active}`)}
                  </p>
                </div>
              </div>
            </div>

            <div className="ap-visual-overlay">
              <div className="flex items-center gap-2.5 min-w-0">
                <IconTile
                  variant="soft"
                  size="sm"
                  aria-hidden="true"
                  className="ap-ai__summary-tile shrink-0"
                >
                  <CalendarCheckIcon />
                </IconTile>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-foreground">
                    {t("summaryTitle", { time: "15:00" })}
                  </p>
                  <p className="truncate text-[11px] text-muted-foreground">
                    {t("summaryMeta")}
                  </p>
                </div>
              </div>
              <Badge variant="success-light" radius="full">
                {t("summaryBadge")}
              </Badge>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
