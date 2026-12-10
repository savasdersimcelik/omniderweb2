"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { CalendarCheckIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";

import "./ai-calls-sections.css";

const LEADS = [30, 60, 120] as const;
const CAPACITIES = [1, 2] as const;
const TURN_WAVE = [42, 78, 54, 92, 48, 70, 36, 84, 58, 74, 46, 88] as const;

const SLOTS: Record<(typeof LEADS)[number], Record<(typeof CAPACITIES)[number], readonly string[]>> = {
  30: { 1: ["15:00"], 2: ["14:30", "15:00"] },
  60: { 1: ["16:00"], 2: ["16:00", "16:30"] },
  120: { 1: ["17:30"], 2: ["17:30", "18:00"] },
};

function CallTurn({ who, text, speaking }: { who: string; text: string; speaking?: boolean }) {
  return (
    <article className={speaking ? "ac-turn is-speaking" : "ac-turn"}>
      <p className="ac-turn__who">{who}</p>
      <div className="ac-turn__line">
        <span className="ac-turn__meter" aria-hidden="true">
          {TURN_WAVE.map((height, index) => (
            <i key={index} style={{ height: `${height}%` }} />
          ))}
        </span>
        <p>{text}</p>
      </div>
    </article>
  );
}

export function AiCallsBookingFaqSection() {
  const t = useTranslations("AiCallsProductPage.booking");
  const [lead, setLead] = useState<(typeof LEADS)[number]>(60);
  const [capacity, setCapacity] = useState<(typeof CAPACITIES)[number]>(2);
  const slots = SLOTS[lead][capacity];
  const chosen = slots[0];
  const offer = useMemo(() => {
    const spoken = slots.length > 1 ? t("slotJoin", { a: slots[0], b: slots[1] }) : slots[0];
    return t("offer", { slots: spoken });
  }, [t, slots]);

  return (
    <section id="ai-calls-booking" className="ac-section ac-section--booking border-t border-line" aria-labelledby="ai-calls-booking-title">
      <Container className="section">
        <div className="ac-stack">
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

          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-stretch">
            <div className="ac-visual-frame flex">
              <Image
                src="/images/products/ai-calls/booking-scene.jpg"
                alt={t("title")}
                width={1200}
                height={900}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="ac-stage">
              <div className="ac-stage__top">
                <div className="ac-call" aria-live="polite">
                  <CallTurn who={t("caller")} text={t("question")} />
                  <CallTurn who={t("assistant")} text={offer} />
                  <CallTurn who={t("caller")} text={t("pick", { time: chosen })} speaking />
                </div>

                <div className="ac-stage__dock">
                  <div className="ac-stage__group">
                    <span id="ai-calls-lead-label">{t("leadLabel")}</span>
                    <div className="ac-seg" role="radiogroup" aria-labelledby="ai-calls-lead-label">
                      {LEADS.map((value) => (
                        <button
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={lead === value}
                          onClick={() => setLead(value)}
                        >
                          {t("minutes", { count: value })}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="ac-stage__group">
                    <span id="ai-calls-capacity-label">{t("capacityLabel")}</span>
                    <div className="ac-seg" role="radiogroup" aria-labelledby="ai-calls-capacity-label">
                      {CAPACITIES.map((value) => (
                        <button
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={capacity === value}
                          onClick={() => setCapacity(value)}
                        >
                          {t("capacity", { count: value })}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
