"use client";

import { useEffect, useState } from "react";
import { CaptionsIcon, PauseIcon, PlayIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./ai-calls-sections.css";

const OUTCOMES = ["booked", "transfer", "callback", "info"] as const;
type OutcomeId = (typeof OUTCOMES)[number];

const DURATION = 46;

const PEAKS = [
  22, 34, 58, 86, 72, 40, 28, 64, 92, 70, 36, 24, 48, 80, 96, 62, 30, 18, 54, 88, 74, 42, 26, 60, 90, 66,
  32, 20, 46, 78, 94, 58, 28, 38, 70, 84, 50, 22, 44, 76, 88, 56, 30, 18, 52, 82, 68, 36,
] as const;

const LINES: Record<OutcomeId, ReadonlyArray<{ at: number; key: string }>> = {
  booked: [
    { at: 8, key: "booked1" },
    { at: 14, key: "booked2" },
    { at: 28, key: "booked3" },
    { at: 36, key: "booked4" },
  ],
  transfer: [
    { at: 8, key: "transfer1" },
    { at: 14, key: "transfer2" },
    { at: 28, key: "transfer3" },
  ],
  callback: [
    { at: 8, key: "callback1" },
    { at: 14, key: "callback2" },
    { at: 28, key: "callback3" },
  ],
  info: [
    { at: 8, key: "info1" },
    { at: 14, key: "info2" },
    { at: 28, key: "info3" },
  ],
};

function clock(total: number) {
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function AiCallsTranscriptPlayerSection() {
  const t = useTranslations("AiCallsProductPage.transcript");
  const [outcome, setOutcome] = useState<OutcomeId>("booked");
  const [time, setTime] = useState(14);
  const [playing, setPlaying] = useState(false);
  const lines = LINES[outcome];
  const active = [...lines].reverse().find((line) => line.at <= time)?.key;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setTime((current) => {
        if (current >= DURATION) {
          setPlaying(false);
          return DURATION;
        }
        return current + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playing]);

  function choose(next: OutcomeId) {
    setOutcome(next);
    setTime(0);
    setPlaying(false);
  }

  return (
    <section
      id="ai-calls-transcript"
      className="ac-section ac-section--transcript border-t border-line"
      aria-labelledby="ai-calls-transcript-title"
    >
      <Container className="section">
        <div className="ac-stack">
          <header className="section-intro ac-copy">
            <p className="wa-section-label">
              <CaptionsIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="ai-calls-transcript-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="ac-stage ac-player">
            <div className="ac-seg ac-seg--wrap" role="radiogroup" aria-label={t("filterLabel")}>
              {OUTCOMES.map((id) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={outcome === id}
                  onClick={() => choose(id)}
                >
                  {t(`outcomes.${id}`)}
                </button>
              ))}
            </div>

            <div className="ac-player__now">
              <button
                type="button"
                className="ac-stage__play"
                aria-pressed={playing}
                aria-label={playing ? t("pause") : t("play")}
                onClick={() => {
                  if (time >= DURATION) setTime(0);
                  setPlaying((value) => !value);
                }}
              >
                {playing ? <PauseIcon aria-hidden="true" /> : <PlayIcon aria-hidden="true" />}
              </button>
              <div className="ac-player__who">
                <p className="ac-kicker">{t(`directions.${outcome}`)}</p>
                <p className="ac-player__number">{t("number")}</p>
              </div>
              <div className="ac-player__meta">
                <span className={cn("ac-badge", `is-${outcome}`)}>{t(`outcomes.${outcome}`)}</span>
                <span className="ac-badge is-kvkk">{t("kvkk")}</span>
              </div>
            </div>

            <div className="ac-scrub" role="group" aria-label={t("waveLabel")}>
              <div className="ac-scrub__face">
                <div className="ac-scrub__wave" aria-hidden="true">
                  {PEAKS.map((height, index) => (
                    <i
                      key={index}
                      className={(index + 0.5) / PEAKS.length <= time / DURATION ? "is-heard" : undefined}
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                <input
                  className="ac-seek"
                  type="range"
                  min={0}
                  max={DURATION}
                  step={1}
                  value={time}
                  aria-label={t("seek")}
                  aria-valuemin={0}
                  aria-valuemax={DURATION}
                  aria-valuenow={time}
                  aria-valuetext={`${clock(time)} / ${clock(DURATION)}`}
                  onChange={(event) => setTime(Number(event.target.value))}
                />
              </div>
              <div className="ac-scrub__times">
                <span>{clock(time)}</span>
                <span>{clock(DURATION)}</span>
              </div>
            </div>

            {lines.length === 0 ? (
              <div className="ac-note">
                <strong>{t("emptyTitle")}</strong>
                <span>{t("emptyBody")}</span>
                <button type="button" className="ac-text-btn" onClick={() => choose("booked")}>
                  {t("emptyAction")}
                </button>
              </div>
            ) : (
              <div className="ac-lines" role="group" aria-label={t("linesLabel")}>
                {lines.map((line) => (
                  <button
                    key={line.key}
                    type="button"
                    className={cn("ac-line", active === line.key && "is-on")}
                    aria-pressed={active === line.key}
                    onClick={() => setTime(line.at)}
                  >
                    <time dateTime={`PT${line.at}S`}>{clock(line.at)}</time>
                    <b>{t(`lines.${line.key}.role`)}</b>
                    <span>{t(`lines.${line.key}.text`)}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
