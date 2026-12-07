"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useDemoModal } from "@/components/demo";
import { BlurFade } from "@/components/ui/blur-fade";
import FluxPay, { type FluxPayStat } from "@/components/ui/fluxpay";
import { cn } from "@/lib/utils";
import { VoiceWave } from "@/components/products/ai-calls/VoiceWave";
import { usePrefersReducedMotion } from "@/components/products/ai-calls/usePrefersReducedMotion";

import "./ai-calls-hero.css";

const TURNS = ["a", "b", "c"] as const;

function LiveCall() {
  const t = useTranslations("AiCallsProductPage.hero");
  const reduce = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const visible = TURNS.slice(0, (reduce ? TURNS.length - 1 : index) + 1);
  const booked = visible.length === TURNS.length;

  useEffect(() => {
    if (reduce || paused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % TURNS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [paused, reduce]);

  return (
    <article
      className="ac-live"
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
      <header className="ac-live__head">
        <strong>{t("number")}</strong>
        <span className="ac-live__dir">{t("direction")}</span>
        <span className="ac-live__dot" aria-hidden="true" />
      </header>
      <VoiceWave active={!paused && !booked} label={t("waveLabel")} />
      <div className="ac-live__log" aria-live="polite">
        {visible.map((id) => {
          const turn = (
            <div className={cn("ac-live__turn", t(`turns.${id}.roleKind`) === "ai" && "is-ai")}>
              <span>{t(`turns.${id}.role`)}</span>
              <p>{t(`turns.${id}.text`)}</p>
            </div>
          );
          if (reduce || id !== visible[visible.length - 1]) return <div key={id}>{turn}</div>;
          return (
            <BlurFade key={id} duration={0.3} offset={6} blur="4px" direction="up">
              {turn}
            </BlurFade>
          );
        })}
      </div>
      <div className="ac-live__foot">
        <p className={cn("ac-live__badge", booked && "is-booked")}>
          {booked ? t("outcomeBooked") : t("outcomeGreeted")}
        </p>
        <button
          type="button"
          className="ac-live__pause"
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? t("resume") : t("pause")}
        </button>
      </div>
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
    <FluxPay
      className="ai-calls-flux-hero"
      badge={t("hero.badge")}
      titleLines={[t("hero.titleLine1"), t("hero.titleLine2")]}
      lead={t("hero.lead")}
      primaryAction={{
        label: t("ctaPrimary"),
        href: "#demo",
        onClick: (event) => {
          event.preventDefault();
          openDemo("ai-calls-hero");
        },
      }}
      secondaryAction={{
        label: t("ctaSecondary"),
        href: "/register",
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
