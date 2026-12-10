"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarOffIcon,
  ClockIcon,
  CoffeeIcon,
  Grid2x2Icon,
  ListOrderedIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { IconTile } from "@/components/reui/icon-tile";
import { cn } from "@/lib/utils";

import "./appointments-sections.css";
import "./appointments-slot-engine.css";

type Mode = "interval" | "custom";
type Duration = 15 | 30 | 60;

const INTERVAL_BY_DURATION: Record<Duration, { morning: string[]; afternoon: string[] }> = {
  15: {
    morning: ["09:00", "09:15", "09:30", "09:45", "10:00", "10:15", "10:30", "11:00", "11:30"],
    afternoon: ["13:00", "13:15", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"],
  },
  30: {
    morning: ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"],
    afternoon: ["13:00", "13:30", "14:00", "14:30", "15:00", "16:00"],
  },
  60: {
    morning: ["09:00", "10:00", "11:00"],
    afternoon: ["13:00", "14:00", "15:00", "16:00"],
  },
};

const CUSTOM_TIMES = ["09:00", "11:00", "14:00", "16:30"];

const POINTS = [
  { id: "interval", Icon: Grid2x2Icon, tone: "interval" },
  { id: "lunch", Icon: CoffeeIcon, tone: "lunch" },
  { id: "holiday", Icon: CalendarOffIcon, tone: "holiday" },
] as const;

const DURATIONS: Duration[] = [15, 30, 60];

export function AppointmentsSlotEngineSection() {
  const t = useTranslations("AppointmentsProductPage.slots");
  const [mode, setMode] = useState<Mode>("interval");
  const [duration, setDuration] = useState<Duration>(30);
  const [picked, setPicked] = useState("14:00");
  const [holiday, setHoliday] = useState(false);

  const bands = useMemo(() => {
    if (mode === "custom") {
      return { morning: CUSTOM_TIMES.slice(0, 2), afternoon: CUSTOM_TIMES.slice(2) };
    }
    return INTERVAL_BY_DURATION[duration];
  }, [mode, duration]);

  const openTimes = useMemo(
    () => [...bands.morning, ...bands.afternoon],
    [bands],
  );
  const openCount = holiday ? 0 : openTimes.length;

  useEffect(() => {
    if (!openTimes.includes(picked)) {
      setPicked(openTimes[0] ?? "09:00");
    }
  }, [openTimes, picked]);

  const selectTime = (time: string) => {
    if (holiday) return;
    setPicked(time);
  };

  return (
    <section
      id="appointments-slots"
      className="ap-section ap-section--slots border-t border-line"
      aria-labelledby="appointments-slots-title"
    >
      <Container className="section">
        <div className="ap-split motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none">
          <div className="ap-copy">
            <header className="section-intro">
              <p className="wa-section-label">
                <ClockIcon aria-hidden="true" />
                {t("eyebrow")}
              </p>
              <h2 id="appointments-slots-title" className="heading-section">
                {t("title")}
              </h2>
              <p className="text-body text-pretty">{t("subtitle")}</p>
            </header>

            <ul className="ap-slots__points w-full !grid-cols-1">
              {POINTS.map(({ id, Icon, tone }) => (
                <li key={id} className="ap-slots__point">
                  <IconTile
                    variant="soft"
                    size="default"
                    aria-hidden="true"
                    className={cn("ap-slots__tile", `is-${tone}`)}
                  >
                    <Icon />
                  </IconTile>
                  <div className="min-w-0">
                    <h3 className="ap-slots__point-title">{t(`points.${id}.title`)}</h3>
                    <p className="ap-slots__point-body text-pretty">{t(`points.${id}.body`)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="ap-widget ap-slots__engine shadow-lg" aria-label={t("engineLabel")}>
            <div className="ap-slots__toolbar">
              <div className="ap-slots__brand">
                <IconTile
                  variant="soft"
                  size="lg"
                  aria-hidden="true"
                  className="ap-slots__tile is-engine"
                >
                  <ListOrderedIcon />
                </IconTile>
                <div className="min-w-0">
                  <p className="ap-slots__engine-title">{t("engineTitle")}</p>
                  <p className="ap-slots__engine-meta">{t("engineHint")}</p>
                </div>
              </div>
              <div className="ap-slots__badges">
                <Badge variant={holiday ? "warning-light" : "success-light"}>
                  {t("openCount", { count: openCount })}
                </Badge>
                <Badge variant="info-light">{t("timezone")}</Badge>
              </div>
            </div>

            <div className="ap-slots__controls">
              <div className="ap-slots__modes" role="tablist" aria-label={t("modesLabel")}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "interval"}
                  className={cn(mode === "interval" && "is-on")}
                  onClick={() => setMode("interval")}
                >
                  {t("interval")}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "custom"}
                  className={cn(mode === "custom" && "is-on")}
                  onClick={() => setMode("custom")}
                >
                  {t("custom")}
                </button>
              </div>

              {mode === "interval" ? (
                <div className="ap-slots__durations" role="group" aria-label={t("durationLabel")}>
                  {DURATIONS.map((value) => (
                    <button
                      key={value}
                      type="button"
                      className={cn(duration === value && "is-on")}
                      aria-pressed={duration === value}
                      onClick={() => setDuration(value)}
                    >
                      {t(`duration${value}`)}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            {holiday ? (
              <div className="ap-slots__empty" role="status">
                <IconTile
                  variant="soft"
                  size="lg"
                  aria-hidden="true"
                  className="ap-slots__tile is-holiday"
                >
                  <CalendarOffIcon />
                </IconTile>
                <div className="min-w-0">
                  <p className="ap-slots__empty-title">{t("emptyTitle")}</p>
                  <p className="ap-slots__empty-body text-pretty">{t("holidayWarning")}</p>
                </div>
              </div>
            ) : (
              <div className="ap-slots__day" aria-label={t("timesLabel")}>
                <Band
                  label={t("morning")}
                  times={bands.morning}
                  picked={picked}
                  onPick={selectTime}
                />
                <div className="ap-slots__break" aria-hidden="true">
                  <span>{t("breakSlot")}</span>
                  <Badge variant="warning-light">{t("lunchShort")}</Badge>
                </div>
                <Band
                  label={t("afternoon")}
                  times={bands.afternoon}
                  picked={picked}
                  onPick={selectTime}
                />
              </div>
            )}

            <button
              type="button"
              className="ap-slots__switch"
              role="switch"
              aria-checked={holiday}
              onClick={() => setHoliday((value) => !value)}
            >
              <span className="ap-slots__switch-copy">
                <strong>{t("holidayLabel")}</strong>
                <span>{holiday ? t("holidayOn") : t("holidayOff")}</span>
              </span>
              <i aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Band({
  label,
  times,
  picked,
  onPick,
}: {
  label: string;
  times: string[];
  picked: string;
  onPick: (time: string) => void;
}) {
  return (
    <div className="ap-slots__band">
      <p className="ap-slots__band-label">{label}</p>
      <div className="ap-slots__chips">
        {times.map((time) => (
          <button
            key={time}
            type="button"
            className={cn(picked === time && "is-on")}
            aria-pressed={picked === time}
            onClick={() => onPick(time)}
          >
            {time}
          </button>
        ))}
      </div>
    </div>
  );
}
