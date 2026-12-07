"use client";

import { useEffect, useRef, useState } from "react";
import {
  FolderKanbanIcon,
  HandIcon,
  SparklesIcon,
  UserRoundIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./email-ai-handoff.css";

type StepId = "intent" | "draft" | "handoff";

const STEPS = ["intent", "draft", "handoff"] as const satisfies ReadonlyArray<StepId>;
const POINTS = [
  { id: "folders", Icon: FolderKanbanIcon },
  { id: "assign", Icon: UserRoundIcon },
  { id: "stop", Icon: HandIcon },
] as const;

const STEP_MS = 2400;

type Hold = {
  reduced: boolean;
  hover: boolean;
  hidden: boolean;
  visible: boolean;
};

export function EmailAiHandoffSection() {
  const t = useTranslations("EmailProductPage.aiHandoff");
  const boardRef = useRef<HTMLDivElement>(null);
  const hold = useRef<Hold>({
    reduced: false,
    hover: false,
    hidden: false,
    visible: true,
  });
  const [step, setStep] = useState(0);
  const active = STEPS[step] ?? STEPS[0];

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
      setStep((current) => (current + 1) % STEPS.length);
    }, STEP_MS);

    return () => {
      window.clearInterval(id);
      media.removeEventListener("change", syncMotion);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <section
      id="email-ai-handoff"
      className="ep-handoff border-t border-line"
      aria-labelledby="email-ai-handoff-title"
    >
      <Container className="section">
        <header className="section-intro ep-handoff__header">
          <div>
            <p className="wa-section-label">
              <SparklesIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="email-ai-handoff-title" className="heading-section ep-handoff__title mt-3">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div
          ref={boardRef}
          className="ep-handoff__board"
          onMouseEnter={() => {
            hold.current.hover = true;
          }}
          onMouseLeave={() => {
            hold.current.hover = false;
          }}
        >
          <div className="ep-handoff__steps" role="tablist" aria-label={t("stepsLabel")}>
            {STEPS.map((id, index) => {
              const selected = id === active;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`email-handoff-${id}`}
                  aria-selected={selected}
                  aria-controls="email-handoff-panel"
                  className={cn("ep-handoff__step", selected && "is-on")}
                  onClick={() => setStep(index)}
                >
                  <span className="ep-handoff__index">{index + 1}</span>
                  <span className="min-w-0">
                    <span className="ep-handoff__step-name">{t(`steps.${id}`)}</span>
                    <span className="ep-handoff__step-hint">{t(`scenes.${id}.hint`)}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="email-handoff-panel"
            role="tabpanel"
            aria-labelledby={`email-handoff-${active}`}
            className="ep-handoff__scene"
          >
            <p className="ep-handoff__from">{t("mail.from")}</p>
            <p className="ep-handoff__subject">{t("mail.subject")}</p>
            <p className="ep-handoff__preview">{t("mail.preview")}</p>

            {active === "intent" ? (
              <dl className="ep-handoff__facts">
                <div>
                  <dt>{t("scenes.intent.categoryLabel")}</dt>
                  <dd>{t("scenes.intent.category")}</dd>
                </div>
                <div>
                  <dt>{t("scenes.intent.priorityLabel")}</dt>
                  <dd>{t("scenes.intent.priority")}</dd>
                </div>
              </dl>
            ) : null}

            {active === "draft" ? (
              <blockquote className="ep-handoff__draft">
                <p className="ep-handoff__kicker">
                  <SparklesIcon aria-hidden="true" />
                  {t("scenes.draft.label")}
                </p>
                <p>{t("scenes.draft.body")}</p>
              </blockquote>
            ) : null}

            {active === "handoff" ? (
              <div className="ep-handoff__assign">
                <UserRoundIcon aria-hidden="true" />
                <div className="min-w-0">
                  <p className="ep-handoff__kicker">{t("scenes.handoff.label")}</p>
                  <p className="ep-handoff__assignee">{t("scenes.handoff.assignee")}</p>
                  <p className="ep-handoff__summary">{t("scenes.handoff.summary")}</p>
                </div>
                <span className="ep-handoff__stopped">{t("scenes.handoff.stopped")}</span>
              </div>
            ) : null}
          </div>

          <p className="sr-only" aria-live="polite">
            {t(`status.${active}`)}
          </p>
        </div>

        <ul className="ep-handoff__points">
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
