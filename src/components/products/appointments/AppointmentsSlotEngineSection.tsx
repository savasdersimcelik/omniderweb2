"use client";

import { useState } from "react";
import { ClockIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./appointments-sections.css";

const INTERVAL = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "13:00", "13:30", "14:00", "14:30", "15:00", "16:00"];
const CUSTOM = ["09:00", "11:00", "14:00", "16:30"];

export function AppointmentsSlotEngineSection() {
  const t = useTranslations("AppointmentsProductPage.slots");
  const [mode, setMode] = useState<"interval" | "custom">("interval");
  const [picked, setPicked] = useState("14:00");
  const [holiday, setHoliday] = useState(false);
  const times = mode === "interval" ? INTERVAL : CUSTOM;

  return (
    <section id="appointments-slots" className="ap-section border-t border-line" aria-labelledby="appointments-slots-title">
      <Container className="section">
        <div className="ap-split ap-split--widget-lead">
          <div className="ap-widget ap-board ap-slot-board">
            <div className="ap-tabs" role="tablist" aria-label={t("modesLabel")}>
              <button type="button" role="tab" aria-selected={mode === "interval"} className={cn(mode === "interval" && "is-on")} onClick={() => setMode("interval")}>
                {t("interval")}
              </button>
              <button type="button" role="tab" aria-selected={mode === "custom"} className={cn(mode === "custom" && "is-on")} onClick={() => setMode("custom")}>
                {t("custom")}
              </button>
            </div>

            <div className="ap-meta">
              <span className="ap-badge is-pending">{t("lunch")}</span>
              <span className="ap-badge is-completed">{t("timezone")}</span>
            </div>

            <div className="ap-times" role="group" aria-label={t("timesLabel")}>
              {(mode === "interval" ? INTERVAL.slice(0, 6) : times).map((time) => (
                <button
                  key={time}
                  type="button"
                  className={cn(picked === time && "is-on")}
                  aria-pressed={picked === time}
                  disabled={holiday}
                  onClick={() => setPicked(time)}
                >
                  {time}
                </button>
              ))}
              {mode === "interval" ? <span className="ap-break">{t("breakSlot")}</span> : null}
              {mode === "interval"
                ? INTERVAL.slice(6).map((time) => (
                    <button
                      key={time}
                      type="button"
                      className={cn(picked === time && "is-on")}
                      aria-pressed={picked === time}
                      disabled={holiday}
                      onClick={() => setPicked(time)}
                    >
                      {time}
                    </button>
                  ))
                : null}
            </div>

            <button
              type="button"
              className="ap-switch"
              role="switch"
              aria-checked={holiday}
              onClick={() => setHoliday((value) => !value)}
            >
              <span className="ap-switch__copy">
                <strong>{t("holidayLabel")}</strong>
                <span>{holiday ? t("holidayOn") : t("holidayOff")}</span>
              </span>
              <i aria-hidden="true" />
            </button>
            {holiday ? <p className="ap-note">{t("holidayWarning")}</p> : null}
          </div>

          <header className="section-intro ap-copy">
            <p className="wa-section-label">
              <ClockIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="appointments-slots-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>
        </div>
      </Container>
    </section>
  );
}
