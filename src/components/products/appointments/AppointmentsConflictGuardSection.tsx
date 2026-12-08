"use client";

import { useEffect, useState } from "react";
import {
  CalendarX2Icon,
  LockKeyholeIcon,
  ShieldCheckIcon,
  TimerIcon,
  ZapIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { IconTile } from "@/components/reui/icon-tile";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { cn } from "@/lib/utils";

import "./appointments-sections.css";
import "./appointments-conflict.css";

type Phase = "race" | "lock" | "done";

const POINTS = [
  { id: "lock", Icon: LockKeyholeIcon, tone: "lock" },
  { id: "race", Icon: ZapIcon, tone: "race" },
  { id: "day", Icon: CalendarX2Icon, tone: "day" },
] as const;

const PHASE_MS: Record<Phase, number> = {
  race: 1400,
  lock: 1100,
  done: 2200,
};

export function AppointmentsConflictGuardSection() {
  const t = useTranslations("AppointmentsProductPage.conflict");
  const [phase, setPhase] = useState<Phase>("race");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setPhase("done");
      return;
    }
    const next: Phase = phase === "race" ? "lock" : phase === "lock" ? "done" : "race";
    const timer = window.setTimeout(() => setPhase(next), PHASE_MS[phase]);
    return () => window.clearTimeout(timer);
  }, [paused, phase]);

  const statusVariant =
    phase === "done" ? "success-light" : phase === "lock" ? "warning-light" : "info-light";

  return (
    <section
      id="appointments-conflict"
      className="ap-section border-t border-line"
      aria-labelledby="appointments-conflict-title"
    >
      <Container className="section">
        <div className="ap-conflict motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none">
          <header className="section-intro ap-conflict__intro">
            <p className="wa-section-label">
              <ShieldCheckIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="appointments-conflict-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <ul className="ap-conflict__points">
            {POINTS.map(({ id, Icon, tone }) => (
              <li key={id} className="ap-conflict__point">
                <IconTile
                  variant="soft"
                  size="default"
                  aria-hidden="true"
                  className={cn("ap-conflict__tile", `is-${tone}`)}
                >
                  <Icon />
                </IconTile>
                <div className="min-w-0">
                  <h3 className="ap-conflict__point-title">{t(`points.${id}.title`)}</h3>
                  <p className="ap-conflict__point-body text-pretty">{t(`points.${id}.body`)}</p>
                </div>
              </li>
            ))}
          </ul>

          <div
            className={cn("ap-conflict__stage", `is-${phase}`)}
            aria-live="polite"
            aria-label={t("demoLabel")}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="ap-conflict__toolbar">
              <div className="ap-conflict__brand">
                <IconTile
                  variant="soft"
                  size="lg"
                  aria-hidden="true"
                  className="ap-conflict__tile is-shield"
                >
                  <ShieldCheckIcon />
                </IconTile>
                <div className="min-w-0">
                  <p className="ap-conflict__engine-title">{t("demoTitle")}</p>
                  <p className="ap-conflict__engine-meta">{t("demoHint")}</p>
                </div>
              </div>
              <Badge variant={statusVariant}>{t(`phase.${phase}`)}</Badge>
            </div>

            <div className="ap-conflict__arena">
              <Lane
                channel="whatsapp"
                label={t("whatsapp")}
                request={t("request")}
                phase={phase}
                role="winner"
                waiting={t("waiting")}
                locking={t("locking")}
                outcome={t("locked")}
                outcomeTone="win"
              />

              <div className="ap-conflict__hub" aria-hidden="true">
                <div className="ap-conflict__slot">
                  <TimerIcon />
                  <strong>14:00</strong>
                </div>
                <div className="ap-conflict__lock">
                  <LockKeyholeIcon />
                  <span>{t("redis")}</span>
                </div>
                <div className="ap-conflict__beams">
                  <i className="is-left" />
                  <i className="is-right" />
                </div>
              </div>

              <Lane
                channel="instagram"
                label={t("instagram")}
                request={t("request")}
                phase={phase}
                role="runner"
                waiting={t("waiting")}
                locking={t("locking")}
                outcome={t("suggested")}
                outcomeTone="alt"
              />
            </div>

            {phase === "done" ? (
              <div className="ap-conflict__result" role="status">
                <IconTile
                  variant="soft"
                  size="default"
                  aria-hidden="true"
                  className="ap-conflict__tile is-shield"
                >
                  <ShieldCheckIcon />
                </IconTile>
                <div className="min-w-0">
                  <p className="ap-conflict__result-title">{t("resultTitle")}</p>
                  <p className="ap-conflict__result-body text-pretty">{t("resultBody")}</p>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Lane({
  channel,
  label,
  request,
  phase,
  role,
  waiting,
  locking,
  outcome,
  outcomeTone,
}: {
  channel: "whatsapp" | "instagram";
  label: string;
  request: string;
  phase: Phase;
  role: "winner" | "runner";
  waiting: string;
  locking: string;
  outcome: string;
  outcomeTone: "win" | "alt";
}) {
  const status =
    phase === "done" ? outcome : phase === "lock" ? locking : waiting;
  const badgeVariant =
    phase === "done"
      ? outcomeTone === "win"
        ? "success-light"
        : "warning-light"
      : phase === "lock"
        ? "warning-light"
        : "secondary";

  return (
    <article
      className={cn(
        "ap-conflict__lane",
        phase === "done" && (role === "winner" ? "is-win" : "is-alt"),
        phase === "lock" && "is-locking",
      )}
    >
      <header className="ap-conflict__lane-head">
        <PlatformIcon name={channel} alt="" size={22} frameClassName="h-9 w-9" />
        <strong>{label}</strong>
      </header>
      <p className="ap-conflict__lane-msg">{request}</p>
      <Badge variant={badgeVariant}>{status}</Badge>
    </article>
  );
}
