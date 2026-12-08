"use client";

import { useEffect, useRef, useState } from "react";
import {
  ActivityIcon,
  AlertTriangleIcon,
  CheckIcon,
  InboxIcon,
  MailOpenIcon,
  MousePointerClickIcon,
  SendIcon,
  ShieldAlertIcon,
  ShieldCheckIcon,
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

import "./email-lifecycle.css";

type ModeId = "healthy" | "issue";
type StepId = "queued" | "sent" | "delivered" | "opened" | "bounced";

const MODES = [
  { id: "healthy", Icon: ShieldCheckIcon, badge: "success-light" as const },
  { id: "issue", Icon: AlertTriangleIcon, badge: "destructive-light" as const },
] as const satisfies ReadonlyArray<{
  id: ModeId;
  Icon: typeof ShieldCheckIcon;
  badge: "success-light" | "destructive-light";
}>;

const HEALTHY: ReadonlyArray<StepId> = ["queued", "sent", "delivered", "opened"];
const ISSUE: ReadonlyArray<StepId> = ["queued", "sent", "bounced"];

const STEP_META = {
  queued: { Icon: InboxIcon },
  sent: { Icon: SendIcon },
  delivered: { Icon: ShieldCheckIcon },
  opened: { Icon: MailOpenIcon },
  bounced: { Icon: AlertTriangleIcon },
} as const;

const METRICS = [
  {
    id: "delivery",
    Icon: ActivityIcon,
    badge: "success-light" as const,
  },
  {
    id: "engagement",
    Icon: MousePointerClickIcon,
    badge: "info-light" as const,
  },
  {
    id: "errors",
    Icon: ShieldAlertIcon,
    badge: "warning-light" as const,
  },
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
  const progress = ((activeIndex + 1) / steps.length) * 100;
  const modeMeta = MODES.find((item) => item.id === mode) ?? MODES[0];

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
        const length =
          modeRef.current === "healthy" ? HEALTHY.length : ISSUE.length;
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
          <p className="wa-section-label">
            <ActivityIcon aria-hidden="true" />
            {t("eyebrow")}
          </p>
          <h2
            id="email-lifecycle-title"
            className="heading-section mt-3 text-balance"
          >
            {t("title")}
          </h2>
          <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>
        </header>

        <div
          ref={boardRef}
          className="ep-life__board motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none"
          onMouseEnter={() => {
            hold.current.hover = true;
          }}
          onMouseLeave={() => {
            hold.current.hover = false;
          }}
        >
          <div className="ep-life__bar">
            <div className="ep-life__bar-title">
              <IconTile
                variant="soft"
                size="sm"
                aria-hidden="true"
                className="ep-life__bar-tile"
              >
                <ActivityIcon />
              </IconTile>
              <div className="min-w-0">
                <p className="ep-life__kicker">{t("widget.kicker")}</p>
                <p className="ep-life__bar-name">{t("widget.title")}</p>
              </div>
            </div>
            <div className="ep-life__bar-badges">
              <Badge variant="success-light" radius="full" className="ep-life__live">
                <span className="ep-life__live-dot" aria-hidden="true" />
                {t("widget.live")}
              </Badge>
              <Badge variant={modeMeta.badge} radius="full">
                {t(`modes.${mode}`)}
              </Badge>
            </div>
          </div>

          <div
            className="ep-life__modes"
            role="tablist"
            aria-label={t("modesLabel")}
          >
            {MODES.map(({ id, Icon }) => {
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
                  <Icon className="size-3.5" aria-hidden="true" />
                  {t(`modes.${id}`)}
                </button>
              );
            })}
          </div>

          <div
            id="email-life-panel"
            role="tabpanel"
            aria-labelledby={`email-life-${mode}`}
            className="ep-life__panel"
          >
            <div className="ep-life__progress" aria-hidden="true">
              <div className="ep-life__progress-track">
                <span
                  className="ep-life__progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="ep-life__progress-meta">
                {t("progress", {
                  current: activeIndex + 1,
                  total: steps.length,
                  label: t(`steps.${active}.label`),
                })}
              </p>
            </div>

            <ol
              key={mode}
              className={cn(
                "ep-life__steps",
                mode === "issue" && "is-issue-path",
              )}
              aria-label={t("stepsLabel")}
            >
              {steps.map((id, index) => {
                const state =
                  index < activeIndex
                    ? "done"
                    : index === activeIndex
                      ? "on"
                      : "wait";
                const Icon = STEP_META[id].Icon;
                const bad = id === "bounced" && state !== "wait";
                return (
                  <li
                    key={id}
                    className={cn(
                      "ep-life__step",
                      `is-${state}`,
                      bad && "is-bad",
                    )}
                  >
                    <div className="ep-life__rail" aria-hidden="true">
                      <span className="ep-life__dot">
                        {state === "done" ? (
                          <CheckIcon className="size-3.5" />
                        ) : (
                          <Icon className="size-3.5" />
                        )}
                      </span>
                      {index < steps.length - 1 ? (
                        <span className="ep-life__line" />
                      ) : null}
                    </div>
                    <div className="ep-life__step-body min-w-0">
                      <div className="ep-life__step-top">
                        <p className="ep-life__label">
                          {t(`steps.${id}.label`)}
                        </p>
                        {state === "on" ? (
                          <Badge
                            variant={bad ? "destructive-light" : "primary-light"}
                            radius="full"
                          >
                            {t("nowBadge")}
                          </Badge>
                        ) : null}
                      </div>
                      <p className="ep-life__time">
                        <time>{t(`steps.${id}.time`)}</time>
                        {id === "opened" ? (
                          <span>{t("steps.opened.meta")}</span>
                        ) : null}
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
          {METRICS.map(({ id, Icon, badge }) => (
            <li key={id}>
              <Card className="ep-life__metric overflow-visible">
                <CardHeader className="ep-life__metric-head">
                  <IconTile
                    variant="soft"
                    size="lg"
                    aria-hidden="true"
                    className="ep-life__metric-tile"
                  >
                    <Icon />
                  </IconTile>
                  <Badge variant={badge} radius="full">
                    {t(`metrics.${id}.badge`)}
                  </Badge>
                </CardHeader>
                <CardContent className="ep-life__metric-body">
                  <p className="ep-life__metric-label">
                    {t(`metrics.${id}.label`)}
                  </p>
                  <CardTitle className="ep-life__metric-value tracking-tight tabular-nums">
                    {t(`metrics.${id}.value`)}
                  </CardTitle>
                  <CardDescription className="ep-life__metric-meta">
                    {t(`metrics.${id}.meta`)}
                  </CardDescription>
                </CardContent>
                <CardFooter className="ep-life__metric-foot">
                  <span>{t(`metrics.${id}.footer`)}</span>
                </CardFooter>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
