"use client";

import { useMemo, useState } from "react";
import {
  CalendarClockIcon,
  CalendarDaysIcon,
  CalendarRangeIcon,
  ClockIcon,
  LayoutListIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { cn } from "@/lib/utils";

import "./campaigns-sections.css";
import "./campaigns-recurrence.css";

const MODES = [
  "monthly_days",
  "weekly_days",
  "every_x_days",
  "scheduled_templates",
] as const;

const WEEKDAYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

const MODE_ICON = {
  monthly_days: CalendarDaysIcon,
  weekly_days: CalendarRangeIcon,
  every_x_days: CalendarClockIcon,
  scheduled_templates: LayoutListIcon,
} as const;

const MONTH_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);

type ModeId = (typeof MODES)[number];
type WeekdayId = (typeof WEEKDAYS)[number];

function toggleInList<T>(list: T[], item: T) {
  return list.includes(item)
    ? list.filter((value) => value !== item)
    : [...list, item];
}

export function CampaignsRecurrenceSection() {
  const t = useTranslations("CampaignsProductPage.recurrence");
  const [mode, setMode] = useState<ModeId>("weekly_days");
  const [monthDays, setMonthDays] = useState<number[]>([1, 15]);
  const [weekDays, setWeekDays] = useState<WeekdayId[]>(["tuesday", "thursday"]);
  const [intervalDays, setIntervalDays] = useState(14);
  const [time, setTime] = useState("10:00");

  const summary = useMemo(() => {
    if (mode === "monthly_days") {
      const days =
        monthDays.length === 0
          ? t("summary.emptyDays")
          : monthDays
              .slice()
              .sort((a, b) => a - b)
              .join(", ");
      return t("summary.monthly", { days, time });
    }
    if (mode === "weekly_days") {
      const days =
        weekDays.length === 0
          ? t("summary.emptyDays")
          : weekDays.map((day) => t(`weekdaysShort.${day}`)).join(", ");
      return t("summary.weekly", { days, time });
    }
    if (mode === "every_x_days") {
      return t("summary.interval", { count: intervalDays, time });
    }
    return t("summary.scheduled");
  }, [intervalDays, mode, monthDays, t, time, weekDays]);

  const runIds = ["r1", "r2", "r3"] as const;

  return (
    <section
      id="campaigns-recurrence"
      className="cp-section border-t border-line"
      aria-labelledby="campaigns-recurrence-title"
    >
      <Container className="section">
        <div className="cp-stack">
          <header className="section-intro cp-copy">
            <p className="wa-section-label">
              <CalendarClockIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="campaigns-recurrence-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="cp-widget cp-rec" aria-label={t("widgetLabel")}>
            <div
              className="cp-rec-modes"
              role="tablist"
              aria-label={t("modesLabel")}
            >
              {MODES.map((id) => {
                const Icon = MODE_ICON[id];
                const active = mode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={cn("cp-rec-mode", active && "is-on")}
                    onClick={() => setMode(id)}
                  >
                    <Icon aria-hidden="true" />
                    <span>
                      <strong>{t(`modes.${id}.tab`)}</strong>
                      <em>{t(`modes.${id}.hint`)}</em>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="cp-rec-body">
              <div
                key={mode}
                role="tabpanel"
                className="cp-rec-panel motion-reduce:animate-none"
              >
                <div className="cp-rec-panel__head">
                  <div>
                    <strong>{t(`modes.${mode}.panelTitle`)}</strong>
                    <p>{t(`modes.${mode}.panelHint`)}</p>
                  </div>
                  <Badge variant="primary-light" radius="full">
                    {t(`modes.${mode}.badge`)}
                  </Badge>
                </div>

                {mode === "monthly_days" ? (
                  <div className="cp-rec-field">
                    <span>{t("monthDaysLabel")}</span>
                    <div
                      className="cp-rec-month"
                      role="group"
                      aria-label={t("monthDaysLabel")}
                    >
                      {MONTH_DAYS.map((day) => {
                        const on = monthDays.includes(day);
                        return (
                          <button
                            key={day}
                            type="button"
                            className={cn("cp-rec-day", on && "is-on")}
                            aria-pressed={on}
                            onClick={() =>
                              setMonthDays((current) =>
                                toggleInList(current, day),
                              )
                            }
                          >
                            {day}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                {mode === "weekly_days" ? (
                  <div className="cp-rec-field">
                    <span>{t("weekDaysLabel")}</span>
                    <div
                      className="cp-rec-week"
                      role="group"
                      aria-label={t("weekDaysLabel")}
                    >
                      {WEEKDAYS.map((day) => {
                        const on = weekDays.includes(day);
                        return (
                          <button
                            key={day}
                            type="button"
                            className={cn(
                              "cp-rec-day cp-rec-day--week",
                              on && "is-on",
                            )}
                            aria-pressed={on}
                            onClick={() =>
                              setWeekDays((current) =>
                                toggleInList(current, day),
                              )
                            }
                          >
                            <span className="cp-rec-day__short">
                              {t(`weekdaysShort.${day}`)}
                            </span>
                            <span className="cp-rec-day__full">
                              {t(`weekdays.${day}`)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                {mode === "every_x_days" ? (
                  <div className="cp-rec-interval">
                    <label
                      className="cp-rec-field"
                      htmlFor="campaigns-rec-interval"
                    >
                      <span>{t("intervalLabel")}</span>
                      <div className="cp-rec-stepper">
                        <button
                          type="button"
                          aria-label={t("intervalDec")}
                          onClick={() =>
                            setIntervalDays((value) => Math.max(1, value - 1))
                          }
                        >
                          −
                        </button>
                        <input
                          id="campaigns-rec-interval"
                          type="number"
                          min={1}
                          value={intervalDays}
                          onChange={(event) =>
                            setIntervalDays(
                              Math.max(1, Number(event.target.value) || 1),
                            )
                          }
                        />
                        <button
                          type="button"
                          aria-label={t("intervalInc")}
                          onClick={() =>
                            setIntervalDays((value) => value + 1)
                          }
                        >
                          +
                        </button>
                      </div>
                    </label>
                    <div className="cp-rec-field">
                      <span>{t("startLabel")}</span>
                      <p className="cp-rec-static">{t("startValue")}</p>
                    </div>
                  </div>
                ) : null}

                {mode === "scheduled_templates" ? (
                  <ul className="cp-rec-items">
                    {(["i1", "i2", "i3"] as const).map((id) => (
                      <li key={id}>
                        <span>{t(`scheduled.${id}.label`)}</span>
                        <strong>{t(`scheduled.${id}.template`)}</strong>
                        <em>{t(`scheduled.${id}.when`)}</em>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {mode !== "scheduled_templates" ? (
                  <div className="cp-rec-time">
                    <label
                      className="cp-rec-field"
                      htmlFor="campaigns-rec-time"
                    >
                      <span>
                        <ClockIcon aria-hidden="true" />
                        {t("timeLabel")}
                      </span>
                      <input
                        id="campaigns-rec-time"
                        type="time"
                        value={time}
                        onChange={(event) => setTime(event.target.value)}
                      />
                    </label>
                    <div className="cp-rec-meta">
                      <span className="cp-rec-pill">{t("timezone")}</span>
                      <span className="cp-rec-pill">{t("endDate")}</span>
                    </div>
                  </div>
                ) : (
                  <div className="cp-rec-meta">
                    <span className="cp-rec-pill">{t("timezone")}</span>
                    <span className="cp-rec-pill">{t("endDate")}</span>
                  </div>
                )}

                <p className="cp-rec-summary">{summary}</p>
              </div>

              <div className="cp-rec-runs">
                <div className="cp-rec-runs__head">
                  <strong>{t("upcoming")}</strong>
                  <Badge variant="info-light" radius="full">
                    {t("runBadge")}
                  </Badge>
                </div>
                <ol className="cp-rec-timeline">
                  {runIds.map((id) => (
                    <li key={`${mode}-${id}`}>
                      <time dateTime={t(`runs.${mode}.${id}.iso`)}>
                        {t(`runs.${mode}.${id}.when`)}
                      </time>
                      <strong>{t(`runs.${mode}.${id}.name`)}</strong>
                      <span>{t(`runs.${mode}.${id}.channel`)}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
