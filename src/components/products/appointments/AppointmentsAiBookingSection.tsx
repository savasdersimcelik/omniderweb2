"use client";

import { useEffect, useRef, useState } from "react";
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

const SLOTS = ["15:00", "16:00", "17:00"] as const;

export function AppointmentsAiBookingSection() {
  const t = useTranslations("AppointmentsProductPage.ai");
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [duplicate, setDuplicate] = useState(false);
  const [slot, setSlot] = useState<(typeof SLOTS)[number]>("15:00");
  const feedRef = useRef<HTMLDivElement>(null);

  const active = STEPS[step]?.id ?? "ask";
  const offerShown = step >= 1;
  const bookedShown = step >= 3;
  const visibleSteps = STEPS.slice(0, step + 1);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || paused) return;
    const timer = window.setInterval(() => {
      setStep((current) => (current + 1) % STEPS.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const feed = feedRef.current;
    if (!feed) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      feed.scrollTop = feed.scrollHeight;
      return;
    }
    feed.scrollTo({ top: feed.scrollHeight, behavior: "smooth" });
  }, [step, slot, offerShown, bookedShown]);

  return (
    <section
      id="appointments-ai"
      className="ap-section border-t border-line"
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

          <div
            id="appointments-ai-panel"
            role="tabpanel"
            aria-labelledby={`appointments-ai-${active}`}
            className="ap-ai__panel"
            aria-label={t("previewLabel")}
          >
            <header className="ap-ai__panel-head">
              <IconTile
                variant="soft"
                size="default"
                aria-hidden="true"
                className="ap-ai__panel-tile"
              >
                <SparklesIcon />
              </IconTile>
              <div className="min-w-0">
                <p className="ap-ai__panel-kicker">{t("assistant")}</p>
                <p className="ap-ai__panel-title">{t("previewTitle")}</p>
              </div>
              <Badge variant="success-light" radius="full">
                {t("live")}
              </Badge>
            </header>

            <div
              ref={feedRef}
              className="ap-ai__feed"
              aria-live="polite"
            >
              <div className="ap-ai__log">
                {visibleSteps.map(({ id }) => {
                  const isUser = id === "ask";
                  return (
                    <article
                      key={id}
                      className={cn(
                        "ap-ai__bubble",
                        isUser ? "is-user" : "is-ai",
                      )}
                    >
                      <span className="ap-ai__bubble-who">
                        {isUser ? t("customer") : t("assistant")}
                      </span>
                      <p>{t(`lines.${id}`)}</p>
                    </article>
                  );
                })}
              </div>

              {offerShown ? (
                <div
                  className="ap-ai__slots"
                  role="group"
                  aria-label={t("slotsLabel")}
                >
                  <p className="ap-ai__slots-label">{t("slotsHint")}</p>
                  <div className="ap-ai__slot-row">
                    {SLOTS.map((value) => {
                      const on = slot === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          className={cn("ap-ai__slot", on && "is-on")}
                          aria-pressed={on}
                          onClick={() => {
                            setSlot(value);
                            setPaused(true);
                            if (step < 3) setStep(3);
                          }}
                        >
                          {value}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {bookedShown ? (
                <div className="ap-ai__summary">
                  <IconTile
                    variant="soft"
                    size="sm"
                    aria-hidden="true"
                    className="ap-ai__summary-tile"
                  >
                    <CalendarCheckIcon />
                  </IconTile>
                  <div className="min-w-0">
                    <p className="ap-ai__summary-title">
                      {t("summaryTitle", { time: slot })}
                    </p>
                    <p className="ap-ai__summary-meta">{t("summaryMeta")}</p>
                  </div>
                  <Badge variant="success-light" radius="full">
                    {t("summaryBadge")}
                  </Badge>
                </div>
              ) : null}

            </div>

            <div className="ap-ai__guard">
              <button
                type="button"
                className="ap-ai__switch"
                role="switch"
                aria-checked={duplicate}
                onClick={() => {
                  setDuplicate((value) => !value);
                  setPaused(true);
                }}
              >
                <span className="ap-ai__switch-copy">
                  <strong>{t("duplicateLabel")}</strong>
                  <span>
                    {duplicate ? t("duplicateOn") : t("duplicateOff")}
                  </span>
                </span>
                <i aria-hidden="true" />
              </button>
              {duplicate ? (
                <p className="ap-ai__note" role="status">
                  {t("duplicateWarning")}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
