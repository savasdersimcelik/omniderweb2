"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ctaActionMarkers } from "@/components/cta";
import { useDemoModal } from "@/components/demo";
import { BlurFade } from "@/components/ui/blur-fade";
import { ProductHeroFrame } from "@/components/products/shared/ProductHeroFrame";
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
  const te = useTranslations("LinkShortenerProductPage.hero.events");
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
  const longUrl = te(`${active}.longUrl`);
  const shortUrl = te(`${active}.shortUrl`);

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
          <code>
            {seen && !reduce ? (
              <BlurFade key={`long-${active}`} duration={0.28} offset={4} blur="3px" direction="up">
                {longUrl}
              </BlurFade>
            ) : (
              longUrl
            )}
          </code>
        </p>
        <p className="ls-live__url is-short is-ready">
          <span>{t("shortLabel")}</span>
          <code>
            {seen && !reduce ? (
              <BlurFade key={`short-${active}`} duration={0.28} offset={4} blur="3px" direction="up">
                {shortUrl}
              </BlurFade>
            ) : (
              shortUrl
            )}
          </code>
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
      <p className="sr-only" aria-live="polite">
        {te(`${active}.name`)} {te(`${active}.channel`)} {te(`${active}.detail`)} {longUrl}{" "}
        {shortUrl}
      </p>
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
    <ProductHeroFrame>
      <FluxPay
        artwork={false}
        className="link-shortener-flux-hero"
        badge={t("hero.badge")}
        titleLines={[t("hero.titleLine1"), t("hero.titleLine2")]}
        titleLinesPhone={[t("hero.titleLinePhone1"), t("hero.titleLinePhone2")]}
        lead={t("hero.lead")}
        leadPhone={t("hero.leadPhone")}
        primaryAction={{
          label: t("ctaPrimary"),
          href: "#demo",
          ...ctaActionMarkers("demo", "hero-link-shortener"),
          onClick: (event) => {
            event.preventDefault();
            openDemo("link-shortener-hero");
          },
        }}
        secondaryAction={{
          label: t("ctaSecondary"),
          href: "/register",
          ...ctaActionMarkers("register", "hero-link-shortener"),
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
          ink: "#0f172a",
        }}
      />
    </ProductHeroFrame>
  );
}
