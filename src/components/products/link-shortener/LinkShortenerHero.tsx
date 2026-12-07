"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useDemoModal } from "@/components/demo";
import { BlurFade } from "@/components/ui/blur-fade";
import FluxPay, { type FluxPayStat } from "@/components/ui/fluxpay";
import { cn } from "@/lib/utils";

import "./link-shortener-hero.css";

const EVENTS = ["ahmet", "selin", "mert"] as const;

type EventId = (typeof EVENTS)[number];

function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduce(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  return reduce;
}

function EventLine({ id }: { id: EventId }) {
  const t = useTranslations("LinkShortenerProductPage.hero.events");

  return (
    <>
      <strong>{t(`${id}.name`)}</strong>
      <span>
        {t(`${id}.channel`)} · {t(`${id}.detail`)}
      </span>
    </>
  );
}

function LiveShorten() {
  const t = useTranslations("LinkShortenerProductPage.hero");
  const reduce = usePrefersReducedMotion();
  const [eventIndex, setEventIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const timer = window.setInterval(() => {
      setSeen(true);
      setEventIndex((current) => (current + 1) % EVENTS.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [paused, reduce]);

  const active = EVENTS[eventIndex];

  return (
    <article
      className="ls-live"
      aria-label={t("previewLabel")}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <header className="ls-live__head">
        <strong>{t("previewTitle")}</strong>
        <span className="ls-live__dot" aria-hidden="true" />
      </header>
      <div className="ls-live__urls">
        <p className="ls-live__url">
          <span>{t("longLabel")}</span>
          <code>{t("longUrl")}</code>
        </p>
        <p className="ls-live__url is-short is-ready">
          <span>{t("shortLabel")}</span>
          <code>{t("shortUrl")}</code>
        </p>
      </div>
      <ul className="ls-live__events">
        {EVENTS.map((id) => {
          const line = (
            <div className="ls-live__line">
              <EventLine id={id} />
            </div>
          );
          const highlight = id === active;
          return (
            <li key={id} className={cn("ls-live__event", highlight && "is-on")}>
              {highlight && seen && !reduce ? (
                <BlurFade key={eventIndex} duration={0.3} offset={6} blur="4px" direction="up">
                  {line}
                </BlurFade>
              ) : (
                line
              )}
            </li>
          );
        })}
      </ul>
      <div className="ls-live__foot">
        <p className="sr-only" aria-live="polite">
          {t(`events.${active}.name`)} {t(`events.${active}.channel`)} {t(`events.${active}.detail`)}
        </p>
        <button
          type="button"
          className="ls-live__pause"
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? t("resume") : t("pause")}
        </button>
      </div>
    </article>
  );
}

export function LinkShortenerHero() {
  const t = useTranslations("LinkShortenerProductPage");
  const { openDemo } = useDemoModal();

  const stats: FluxPayStat[] = [
    { text: t("hero.domainValue"), label: t("hero.domainLabel") },
    { text: t("hero.personValue"), label: t("hero.personLabel") },
  ];

  return (
    <FluxPay
      className="link-shortener-flux-hero"
      badge={t("hero.badge")}
      titleLines={[t("hero.titleLine1"), t("hero.titleLine2")]}
      lead={t("hero.lead")}
      primaryAction={{
        label: t("ctaPrimary"),
        href: "#demo",
        onClick: (event) => {
          event.preventDefault();
          openDemo("link-shortener-hero");
        },
      }}
      secondaryAction={{
        label: t("ctaSecondary"),
        href: "/register",
      }}
      aside={<LiveShorten />}
      stats={stats}
      height="calc(100svh - var(--header-height, 3.5rem) - 1px)"
      fonts={{
        sans: "var(--font-sans, ui-sans-serif, system-ui, sans-serif)",
        serif: "var(--font-heading, ui-serif, Georgia, serif)",
        mono: "var(--font-mono, ui-monospace, monospace)",
      }}
      palette={{
        night: "#ffffff",
        ink: "var(--color-foreground)",
        restColor: "#c7d2fe",
        litColor: "#6366f1",
        paleColor: "#e0e7ff",
        rippleColor: "#4f46e5",
        rippleWhite: "#eef2ff",
        glowCore: "#eef2ff",
        glowMid: "#a5b4fc",
        glowWash: "#818cf8",
      }}
      field={{
        restOpacity: 0.75,
        paleOpacity: 0.55,
      }}
      glow={{
        strength: 0.55,
      }}
    />
  );
}
