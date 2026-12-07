"use client";

import { useMemo, useState } from "react";
import { CalendarCheckIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./ai-calls-sections.css";

const LEADS = [30, 60, 120] as const;
const CAPACITIES = [1, 2] as const;

const SLOTS: Record<(typeof LEADS)[number], Record<(typeof CAPACITIES)[number], readonly string[]>> = {
  30: { 1: ["15:00"], 2: ["14:30", "15:00"] },
  60: { 1: ["16:00"], 2: ["16:00", "16:30"] },
  120: { 1: ["17:30"], 2: ["17:30", "18:00"] },
};

export function AiCallsBookingFaqSection() {
  const t = useTranslations("AiCallsProductPage.booking");
  const [lead, setLead] = useState<(typeof LEADS)[number]>(60);
  const [capacity, setCapacity] = useState<(typeof CAPACITIES)[number]>(2);
  const [slot, setSlot] = useState<string | null>(null);
  const slots = SLOTS[lead][capacity];
  const offer = useMemo(
    () => t("offer", { lead, capacity, slots: slots.join(", ") }),
    [t, lead, capacity, slots],
  );

  function chooseLead(next: (typeof LEADS)[number]) {
    setLead(next);
    setSlot(null);
  }

  function chooseCapacity(next: (typeof CAPACITIES)[number]) {
    setCapacity(next);
    setSlot(null);
  }

  return (
    <section id="ai-calls-booking" className="ac-section border-t border-line" aria-labelledby="ai-calls-booking-title">
      <Container className="section">
        <div className="ac-split ac-split--widget-lead">
          <header className="section-intro ac-copy">
            <p className="wa-section-label">
              <CalendarCheckIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="ai-calls-booking-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="ac-widget ac-board">
            <div className="ac-field">
              <span id="ai-calls-lead-label">{t("leadLabel")}</span>
              <div className="ac-row" role="radiogroup" aria-labelledby="ai-calls-lead-label">
                {LEADS.map((value) => (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    className={cn("ac-chip", lead === value && "is-on")}
                    aria-checked={lead === value}
                    onClick={() => chooseLead(value)}
                  >
                    {t("minutes", { count: value })}
                  </button>
                ))}
              </div>
            </div>

            <div className="ac-field">
              <span id="ai-calls-capacity-label">{t("capacityLabel")}</span>
              <div className="ac-row" role="radiogroup" aria-labelledby="ai-calls-capacity-label">
                {CAPACITIES.map((value) => (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    className={cn("ac-chip", capacity === value && "is-on")}
                    aria-checked={capacity === value}
                    onClick={() => chooseCapacity(value)}
                  >
                    {t("capacity", { count: value })}
                  </button>
                ))}
              </div>
            </div>

            <div className="ac-chat" aria-live="polite">
              <article className="ac-bubble ac-bubble--user">
                <span>{t("caller")}</span>
                <p>{t("question")}</p>
              </article>
              <article className="ac-bubble ac-bubble--ai">
                <span>{t("assistant")}</span>
                <p>{offer}</p>
              </article>
            </div>

            <div className="ac-field">
              <span>{t("slotsLabel")}</span>
              <div className="ac-row" role="group" aria-label={t("slotsLabel")}>
                {slots.map((time) => (
                  <button
                    key={time}
                    type="button"
                    className={cn("ac-chip", slot === time && "is-on")}
                    aria-pressed={slot === time}
                    onClick={() => setSlot(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <p className={cn("ac-note", slot && "is-booked")} aria-live="polite">
              <strong>{slot ? t("outcome") : t("waiting")}</strong>
              <span>{slot ? t("bookedDetail", { time: slot }) : t("waitingDetail")}</span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
