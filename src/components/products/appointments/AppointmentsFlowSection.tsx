"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  CalendarCheckIcon,
  Clock3Icon,
  MessageSquareCheckIcon,
  SaveIcon,
  WaypointsIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { IconTile } from "@/components/reui/icon-tile";
import { cn } from "@/lib/utils";

import "./appointments-sections.css";
import "./appointments-flow.css";

const PATH = ["hours", "slots", "create", "confirm"] as const;

const HOUR_FILTER = [
  { time: "09:00", state: "free" },
  { time: "15:00", state: "busy" },
  { time: "17:00", state: "free" },
  { time: "22:30", state: "out" },
] as const;

const SLOT_PREVIEW = HOUR_FILTER.filter((item) => item.state === "free").map(
  (item) => item.time,
);

export function AppointmentsFlowSection() {
  const t = useTranslations("AppointmentsProductPage.flow");
  const [pulse, setPulse] = useState(0);
  const [paused, setPaused] = useState(false);

  const focus = PATH[Math.min(pulse, PATH.length - 1)];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || paused) return;
    const timer = window.setInterval(() => {
      setPulse((value) => (value + 1) % PATH.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      id="appointments-flow"
      className="ap-section ap-section--flow border-t border-line"
      aria-labelledby="appointments-flow-title"
    >
      <Container className="section">
        <div
          className="ap-flow motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <header className="section-intro ap-flow__intro">
            <p className="wa-section-label">
              <WaypointsIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="appointments-flow-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="ap-flow__canvas" aria-label={t("stepsLabel")}>
            <div className="ap-flow__grid" aria-hidden="true" />

            <div className="ap-flow__track">
              <FlowNode
                hot={focus === "hours"}
                kind={t("kindFilter")}
                title={t("nodes.hours")}
                badge={t("hoursBadge")}
                badgeVariant="primary-light"
                Icon={Clock3Icon}
                tileClass="is-hours"
                onSelect={() => {
                  setPulse(0);
                  setPaused(true);
                }}
              >
                <p className="ap-flow__window tabular-nums">{t("hoursWindow")}</p>
                <div
                  className="ap-flow__slots"
                  role="list"
                  aria-label={t("hoursFilterLabel")}
                >
                  {HOUR_FILTER.map(({ time, state }) => (
                    <span
                      key={time}
                      role="listitem"
                      className={cn(
                        "ap-flow__slot",
                        state === "free" && "is-ok",
                        state === "busy" && "is-busy",
                        state === "out" && "is-out",
                      )}
                      title={
                        state === "free"
                          ? t("slotFree")
                          : state === "busy"
                            ? t("slotBusy")
                            : t("slotOut")
                      }
                    >
                      {time}
                    </span>
                  ))}
                </div>
                <p className="ap-flow__note text-pretty">{t("details.hours")}</p>
              </FlowNode>

              <span className="ap-flow__join is-open" aria-hidden="true">
                <span className="ap-flow__join-line" />
              </span>

              <div className="ap-flow__lane is-live">
                <FlowNode
                  hot={focus === "slots"}
                  kind={t("kindAction")}
                  title={t("nodes.slots")}
                  badge={t("withSlots")}
                  badgeVariant="success-light"
                  Icon={CalendarCheckIcon}
                  onSelect={() => {
                    setPulse(1);
                    setPaused(true);
                  }}
                >
                  <div className="ap-flow__slots" role="presentation">
                    {SLOT_PREVIEW.map((time) => (
                      <span key={time} className="ap-flow__slot is-ok">
                        {time}
                      </span>
                    ))}
                  </div>
                  <p className="ap-flow__note text-pretty">{t("details.slots")}</p>
                </FlowNode>

                <span className="ap-flow__wire" aria-hidden="true" />

                <FlowNode
                  hot={focus === "create"}
                  kind={t("kindAction")}
                  title={t("nodes.create")}
                  badge={t("createState")}
                  badgeVariant="primary-light"
                  Icon={SaveIcon}
                  onSelect={() => {
                    setPulse(2);
                    setPaused(true);
                  }}
                >
                  <p className="ap-flow__note text-pretty">{t("details.create")}</p>
                </FlowNode>

                <span className="ap-flow__wire" aria-hidden="true" />

                <FlowNode
                  hot={focus === "confirm"}
                  kind={t("kindSend")}
                  title={t("nodes.confirm")}
                  badge={t("confirmState")}
                  badgeVariant="success-light"
                  Icon={MessageSquareCheckIcon}
                  onSelect={() => {
                    setPulse(3);
                    setPaused(true);
                  }}
                >
                  <div className="ap-flow__bubble">
                    <span>{t("confirmPreviewLabel")}</span>
                    <p>{t("confirmPreview")}</p>
                  </div>
                  <p className="ap-flow__note text-pretty">{t("details.confirm")}</p>
                </FlowNode>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function FlowNode({
  hot,
  kind,
  title,
  badge,
  badgeVariant,
  Icon,
  tileClass,
  onSelect,
  children,
}: {
  hot: boolean;
  kind: string;
  title: string;
  badge: string;
  badgeVariant:
    | "success-light"
    | "primary-light"
    | "info-light"
    | "warning-light";
  Icon: typeof Clock3Icon;
  tileClass?: string;
  onSelect: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={cn("ap-flow__card ap-flow__card--node", hot && "is-hot")}
      onClick={onSelect}
    >
      <div className="ap-flow__card-head">
        <IconTile
          variant={hot ? "elevated" : "soft"}
          size="sm"
          aria-hidden="true"
          className={cn("ap-flow__tile", tileClass)}
        >
          <Icon />
        </IconTile>
        <div className="min-w-0">
          <p className="ap-flow__kind">{kind}</p>
          <h3 className="ap-flow__card-title">{title}</h3>
        </div>
        <Badge variant={badgeVariant} radius="full">
          {badge}
        </Badge>
      </div>
      {children}
    </button>
  );
}
