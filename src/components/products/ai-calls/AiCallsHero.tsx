"use client";

import { ChevronRightIcon, MicIcon, PhoneOffIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { ctaActionMarkers } from "@/components/cta";
import { useDemoModal } from "@/components/demo";
import { ProductHeroFrame } from "@/components/products/shared/ProductHeroFrame";
import FluxPay, { type FluxPayStat } from "@/components/ui/fluxpay";
import { CallFlag } from "./CallFlag";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

import "./ai-calls-hero.css";

const WAVE = [8, 14, 10, 18, 12, 22, 16, 26, 14, 20, 11, 24, 18, 28, 15, 22, 12, 18, 9, 16, 8, 14] as const;

function clockStart(value: string) {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return 5;
  return Number(match[1]) * 60 + Number(match[2]);
}

function clockLabel(total: number) {
  const minutes = Math.floor(total / 60) % 60;
  const seconds = total % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function LiveCall() {
  const t = useTranslations("AiCallsProductPage.hero");
  const reduced = usePrefersReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const [seconds, setSeconds] = useState(() => clockStart(t("duration")));
  const [held, setHeld] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const running = !reduced && !held && !quiet;

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const observer = new IntersectionObserver(
      ([entry]) => setQuiet(!entry.isIntersecting || document.hidden),
      { threshold: 0.25 },
    );
    observer.observe(card);
    const onHide = () => {
      if (document.hidden) setQuiet(true);
      else {
        const box = card.getBoundingClientRect();
        setQuiet(box.bottom < 0 || box.top > window.innerHeight);
      }
    };
    document.addEventListener("visibilitychange", onHide);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onHide);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSeconds((value) => value + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  return (
    <article
      ref={cardRef}
      className={reduced ? "ac-live" : running ? "ac-live is-live" : "ac-live is-live is-paused"}
      aria-label={t("previewLabel")}
    >
        <header className="ac-live__top">
          <p className="ac-live__place">
            <CallFlag code={t("flag")} className="ac-live__flag" />
            <span>{t("place")}</span>
          </p>
          <p className="ac-live__time">
            <button
              type="button"
              className="ac-live__pause"
              aria-pressed={held}
              aria-label={held ? t("resume") : t("pause")}
              onClick={() => setHeld((value) => !value)}
            />
            <span className="tabular-nums">{reduced ? t("duration") : clockLabel(seconds)}</span>
          </p>
        </header>

        <div className="ac-live__person">
          <img
            className="ac-live__avatar"
            src="/images/hero/trust/1.jpg"
            alt=""
            width={56}
            height={56}
          />
          <div className="ac-live__who">
            <p className="ac-live__name">{t("caller")}</p>
            <p className="ac-live__phone tabular-nums">{t("phone")}</p>
          </div>
          <div className="ac-live__actions" aria-hidden="true">
            <span className="ac-live__mic">
              <MicIcon />
            </span>
            <span className="ac-live__end">
              <PhoneOffIcon />
            </span>
          </div>
        </div>

        <div className="ac-live__record">
          <span className="ac-live__bars" role="img" aria-label={t("waveLabel")}>
            {WAVE.map((height, index) => (
              <i key={index} style={{ height: `${height}px` }} />
            ))}
          </span>
          <span className="ac-live__recording">{t("recording")}</span>
        </div>

        <footer className="ac-live__foot">
          <a className="ac-live__thread" href="#ai-calls-transcript">
            {t("thread")}
          </a>
          <a className="ac-live__id" href="#ai-calls-transcript">
            {t("threadId")}
            <ChevronRightIcon aria-hidden="true" />
          </a>
        </footer>
    </article>
  );
}

export function AiCallsHero() {
  const t = useTranslations("AiCallsProductPage");
  const { openDemo } = useDemoModal();

  const stats: FluxPayStat[] = [
    { text: t("hero.alwaysValue"), label: t("hero.alwaysLabel") },
    { text: t("hero.liveValue"), label: t("hero.liveLabel") },
  ];

  return (
    <ProductHeroFrame>
      <FluxPay
        artwork={false}
        className="ai-calls-flux-hero"
      badge={t("hero.badge")}
      titleLines={[t("hero.titleLine1"), t("hero.titleLine2")]}
      titleLinesPhone={[t("hero.titleLinePhone1"), t("hero.titleLinePhone2")]}
      lead={t("hero.lead")}
        leadPhone={t("hero.leadPhone")}
      primaryAction={{
        label: t("ctaPrimary"),
        href: "#demo",
        ...ctaActionMarkers("demo", "hero-ai-calls"),
        onClick: (event) => {
          event.preventDefault();
          openDemo("ai-calls-hero");
        },
      }}
      secondaryAction={{
        label: t("ctaSecondary"),
        href: "/register",
        ...ctaActionMarkers("register", "hero-ai-calls"),
      }}
      aside={<LiveCall />}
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
      }}
      />
    </ProductHeroFrame>
  );
}
