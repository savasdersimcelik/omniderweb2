"use client";

import { useEffect, useRef, useState } from "react";
import { ActivityIcon, MousePointerClickIcon, ShieldAlertIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./email-lifecycle.css";

type ModeId = "healthy" | "issue";
type StepId = "queued" | "sent" | "delivered" | "opened" | "bounced";

const MODES = ["healthy", "issue"] as const satisfies ReadonlyArray<ModeId>;
const HEALTHY: ReadonlyArray<StepId> = ["queued", "sent", "delivered", "opened"];
const ISSUE: ReadonlyArray<StepId> = ["queued", "sent", "bounced"];
const METRICS = [
  { id: "delivery", Icon: ActivityIcon },
  { id: "engagement", Icon: MousePointerClickIcon },
  { id: "errors", Icon: ShieldAlertIcon },
] as const;

const STEP_MS = 1600;

type Hold = {
  reduced: boolean;
  hover: boolean;
  hidden: boolean;
  visible: boolean;
};

export function EmailLifecycleSection() {
  const t = useTranslations("EmailProductPage.lifecycle");
  const boardRef = useRef<HTMLDivElement>(null);
  const hold = useRef<Hold>({
    reduced: false,
    hover: false,
    hidden: false,
    visible: true,
  });
  const [mode, setMode] = useState<ModeId>("healthy");
  const [cursor, setCursor] = useState(0);
  const modeRef = useRef<ModeId>("healthy");
  const steps = mode === "healthy" ? HEALTHY : ISSUE;
  const activeIndex = cursor % steps.length;
  const active = steps[activeIndex] ?? steps[0];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      hold.current.reduced = media.matches;
    };
    syncMotion();
    media.addEventListener("change", syncMotion);

    const node = boardRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        hold.current.visible = entry?.isIntersecting ?? true;
      },
      { threshold: 0.25 },
    );
    if (node) observer.observe(node);

    const onVisibility = () => {
      hold.current.hidden = document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    const id = window.setInterval(() => {
      const gate = hold.current;
      if (gate.reduced || gate.hover || gate.hidden || !gate.visible) return;
      setCursor((current) => {
        const length = modeRef.current === "healthy" ? HEALTHY.length : ISSUE.length;
        return (current + 1) % length;
      });
    }, STEP_MS);

    return () => {
      window.clearInterval(id);
      media.removeEventListener("change", syncMotion);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  function selectMode(next: ModeId) {
    modeRef.current = next;
    setMode(next);
    setCursor(0);
  }

  return (
    <section
      id="email-lifecycle"
      className={cn("ep-life border-t border-line", mode === "issue" && "is-issue")}
      aria-labelledby="email-lifecycle-title"
    >
      <Container className="section">
        <header className="section-intro ep-life__header">
          <div>
            <p className="wa-section-label">
              <ActivityIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="email-lifecycle-title" className="heading-section ep-life__title mt-3">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div
          ref={boardRef}
          className="ep-life__board"
          onMouseEnter={() => {
            hold.current.hover = true;
          }}
          onMouseLeave={() => {
            hold.current.hover = false;
          }}
        >
          <div className="ep-life__modes" role="tablist" aria-label={t("eyebrow")}>
            {MODES.map((id) => {
              const selected = id === mode;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`email-life-${id}`}
                  aria-selected={selected}
                  aria-controls="email-life-panel"
                  className={cn("ep-life__mode", selected && "is-on")}
                  onClick={() => selectMode(id)}
                >
                  {t(`modes.${id}`)}
                </button>
              );
            })}
          </div>

          <div id="email-life-panel" role="tabpanel" aria-labelledby={`email-life-${mode}`}>
            <ol className="ep-life__steps" aria-label={t("stepsLabel")}>
              {steps.map((id, index) => {
                const state = index < activeIndex ? "done" : index === activeIndex ? "on" : "wait";
                return (
                  <li
                    key={id}
                    className={cn(
                      "ep-life__step",
                      `is-${state}`,
                      id === "bounced" && state !== "wait" && "is-bad",
                    )}
                  >
                    <span className="ep-life__dot" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="ep-life__label">{t(`steps.${id}.label`)}</p>
                      <p className="ep-life__time">
                        <time>{t(`steps.${id}.time`)}</time>
                        {id === "opened" ? <span>{t("steps.opened.meta")}</span> : null}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <p className="sr-only" aria-live="polite">
            {t(`status.${active}`)}
          </p>
        </div>

        <ul className="ep-life__metrics">
          {METRICS.map(({ id, Icon }) => (
            <li key={id}>
              <Icon aria-hidden="true" />
              <p className="ep-life__metric-label">{t(`metrics.${id}.label`)}</p>
              <p className="ep-life__metric-value">{t(`metrics.${id}.value`)}</p>
              <p className="ep-life__metric-meta">{t(`metrics.${id}.meta`)}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
