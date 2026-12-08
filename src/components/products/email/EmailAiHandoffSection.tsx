"use client";

import { useEffect, useRef, useState } from "react";
import {
  FolderKanbanIcon,
  HandIcon,
  SparklesIcon,
  TagsIcon,
  UserRoundIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { IconTile } from "@/components/reui/icon-tile";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

import "./email-ai-handoff.css";

type StepId = "intent" | "draft" | "handoff";

const STEPS = [
  { id: "intent", Icon: TagsIcon },
  { id: "draft", Icon: SparklesIcon },
  { id: "handoff", Icon: UserRoundIcon },
] as const satisfies ReadonlyArray<{
  id: StepId;
  Icon: typeof TagsIcon;
}>;

const POINTS = [
  { id: "folders", Icon: FolderKanbanIcon, badge: "info-light" as const },
  { id: "assign", Icon: UserRoundIcon, badge: "primary-light" as const },
  { id: "stop", Icon: HandIcon, badge: "success-light" as const },
] as const;

const STEP_MS = 2400;

type Hold = {
  reduced: boolean;
  hover: boolean;
  hidden: boolean;
  visible: boolean;
};

function stepState(index: number, activeIndex: number) {
  if (index < activeIndex) return "done" as const;
  if (index === activeIndex) return "active" as const;
  return "waiting" as const;
}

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
  const active = STEPS[step]?.id ?? STEPS[0].id;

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
            <h2
              id="email-ai-handoff-title"
              className="heading-section ep-handoff__title mt-3"
            >
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div
          ref={boardRef}
          className="ep-handoff__board motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none"
          onMouseEnter={() => {
            hold.current.hover = true;
          }}
          onMouseLeave={() => {
            hold.current.hover = false;
          }}
        >
          <div className="ep-handoff__topbar">
            <div className="min-w-0">
              <p className="ep-handoff__kicker">{t("widget.kicker")}</p>
              <p className="ep-handoff__board-title tracking-tight">
                {t("widget.title")}
              </p>
            </div>
            <Badge variant="success-light" radius="full" className="ep-handoff__live">
              <span className="ep-handoff__live-dot" aria-hidden="true" />
              {t("widget.live")}
            </Badge>
          </div>

          <div className="ep-handoff__layout">
            <div
              className="ep-handoff__steps"
              role="tablist"
              aria-label={t("stepsLabel")}
            >
              {STEPS.map(({ id, Icon }, index) => {
                const state = stepState(index, step);
                const selected = state === "active";
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    id={`email-handoff-${id}`}
                    aria-selected={selected}
                    aria-controls="email-handoff-panel"
                    className={cn("ep-handoff__step", `is-${state}`)}
                    onClick={() => setStep(index)}
                  >
                    <IconTile
                      variant="soft"
                      size="sm"
                      aria-hidden="true"
                      className="ep-handoff__step-tile"
                    >
                      <Icon />
                    </IconTile>
                    <span className="min-w-0">
                      <span className="ep-handoff__step-name">
                        {t(`steps.${id}`)}
                      </span>
                      <span className="ep-handoff__step-hint">
                        {t(`scenes.${id}.hint`)}
                      </span>
                    </span>
                    <Badge
                      variant={
                        state === "done"
                          ? "success-light"
                          : state === "active"
                            ? "primary-light"
                            : "outline"
                      }
                      radius="full"
                      className="ep-handoff__step-badge"
                    >
                      {t(`widget.state.${state}`)}
                    </Badge>
                  </button>
                );
              })}
            </div>

            <div
              id="email-handoff-panel"
              role="tabpanel"
              aria-labelledby={`email-handoff-${active}`}
              className="ep-handoff__stage"
            >
              <article className="ep-handoff__mail">
                <div className="ep-handoff__mail-head">
                  <span className="ep-handoff__avatar" aria-hidden="true">
                    A
                  </span>
                  <div className="min-w-0">
                    <p className="ep-handoff__from">{t("mail.from")}</p>
                    <p className="ep-handoff__subject">{t("mail.subject")}</p>
                  </div>
                  <span className="ep-handoff__time">{t("mail.time")}</span>
                </div>
                <p className="ep-handoff__preview">{t("mail.preview")}</p>
              </article>

              <div className="ep-handoff__payload">
                <div
                  className={cn(
                    "ep-handoff__panel",
                    active === "intent" && "is-on",
                  )}
                  inert={active !== "intent" ? true : undefined}
                  aria-hidden={active !== "intent"}
                >
                  <dl className="ep-handoff__facts">
                    <div>
                      <dt>{t("scenes.intent.categoryLabel")}</dt>
                      <dd>
                        <Badge variant="info-light" radius="full">
                          {t("scenes.intent.category")}
                        </Badge>
                      </dd>
                    </div>
                    <div>
                      <dt>{t("scenes.intent.priorityLabel")}</dt>
                      <dd>
                        <Badge variant="warning-light" radius="full">
                          {t("scenes.intent.priority")}
                        </Badge>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div
                  className={cn(
                    "ep-handoff__panel",
                    active === "draft" && "is-on",
                  )}
                  inert={active !== "draft" ? true : undefined}
                  aria-hidden={active !== "draft"}
                >
                  <blockquote className="ep-handoff__draft">
                    <p className="ep-handoff__payload-kicker">
                      <SparklesIcon aria-hidden="true" />
                      {t("scenes.draft.label")}
                    </p>
                    <p>{t("scenes.draft.body")}</p>
                  </blockquote>
                </div>

                <div
                  className={cn(
                    "ep-handoff__panel",
                    active === "handoff" && "is-on",
                  )}
                  inert={active !== "handoff" ? true : undefined}
                  aria-hidden={active !== "handoff"}
                >
                  <div className="ep-handoff__assign">
                    <div className="ep-handoff__assign-top">
                      <IconTile
                        variant="soft"
                        size="default"
                        aria-hidden="true"
                        className="ep-handoff__assign-tile"
                      >
                        <UserRoundIcon />
                      </IconTile>
                      <div className="min-w-0">
                        <p className="ep-handoff__payload-kicker">
                          {t("scenes.handoff.label")}
                        </p>
                        <p className="ep-handoff__assignee">
                          {t("scenes.handoff.assignee")}
                        </p>
                      </div>
                      <Badge
                        variant="success-light"
                        radius="full"
                        className="ep-handoff__stopped"
                      >
                        {t("scenes.handoff.stopped")}
                      </Badge>
                    </div>
                    <p className="ep-handoff__summary">
                      {t("scenes.handoff.summary")}
                    </p>
                    <div className="ep-handoff__actions" aria-hidden="true">
                      <span className="ep-handoff__action is-ghost">
                        {t("widget.deny")}
                      </span>
                      <span className="ep-handoff__action is-primary">
                        {t("widget.allow")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            {t(`status.${active}`)}
          </p>
        </div>

        <ul className="ep-handoff__points">
          {POINTS.map(({ id, Icon, badge }) => (
            <li key={id}>
              <Card className="ep-handoff__point overflow-visible">
                <CardHeader className="ep-handoff__point-head">
                  <IconTile
                    variant="soft"
                    size="lg"
                    aria-hidden="true"
                    className="ep-handoff__point-tile"
                  >
                    <Icon />
                  </IconTile>
                  <Badge variant={badge} radius="full">
                    {t(`points.${id}.badge`)}
                  </Badge>
                </CardHeader>
                <CardContent className="ep-handoff__point-body">
                  <CardTitle className="ep-handoff__point-title tracking-tight">
                    {t(`points.${id}.title`)}
                  </CardTitle>
                  <CardDescription className="ep-handoff__point-copy">
                    {t(`points.${id}.body`)}
                  </CardDescription>
                </CardContent>
                <CardFooter className="ep-handoff__point-foot">
                  <span>{t(`points.${id}.footer`)}</span>
                </CardFooter>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
