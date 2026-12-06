"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useDemoModal } from "@/components/demo";
import FluxPay, { type FluxPayStat } from "@/components/ui/fluxpay";
import { cn } from "@/lib/utils";

import "./appointments-hero.css";

const CHANNEL_MARKS = [
  { src: "/icons/platforms/whatsapp.png", label: "WhatsApp" },
  { src: "/icons/platforms/instagram.png", label: "Instagram" },
  { src: "/icons/platforms/webchat.svg", label: "Webchat" },
] as const;

const SLOTS = ["14:30", "15:00", "16:00"] as const;

function ChannelMarks({ title, label }: { title: string; label: string }) {
  return (
    <p className="appointments-flux-sources">
      <span className="appointments-flux-sources__marks" aria-hidden="true">
        {CHANNEL_MARKS.map((mark) => (
          <img key={mark.src} src={mark.src} alt="" width={28} height={28} />
        ))}
      </span>
      <span>
        <strong>{title}</strong>
        <span>{label}</span>
      </span>
    </p>
  );
}

function LiveBooking() {
  const t = useTranslations("AppointmentsProductPage.hero");
  const [selected, setSelected] = useState<(typeof SLOTS)[number]>("15:00");
  const [confirmedOn, setConfirmedOn] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || confirmedOn) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setTimeout(() => setConfirmedOn(true), media.matches ? 0 : 1600);
    return () => window.clearTimeout(timer);
  }, [paused, confirmedOn]);

  return (
    <article
      className="ap-live"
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
      <header className="ap-live__head">
        <img src="/icons/platforms/whatsapp.png" alt="" width={24} height={24} />
        <strong>{t("previewTitle")}</strong>
        <span className="ap-live__dot" aria-hidden="true" />
      </header>
      <div className="ap-live__msg">
        <span>{t("customer")}</span>
        <p>{t("customerMessage")}</p>
      </div>
      <div className="ap-live__chips" role="group" aria-label={t("slotsLabel")}>
        {SLOTS.map((slot) => (
          <button
            key={slot}
            type="button"
            className={cn("ap-live__chip", selected === slot && "is-on")}
            aria-pressed={selected === slot}
            onClick={() => {
              setSelected(slot);
              setConfirmedOn(true);
            }}
          >
            {slot}
          </button>
        ))}
      </div>
      <div className={cn("ap-live__confirm", confirmedOn && "is-on")} aria-live="polite">
        <strong>{t("confirmed")}</strong>
        <span>{t("confirmedDetail", { time: selected })}</span>
      </div>
    </article>
  );
}

export function AppointmentsHero() {
  const t = useTranslations("AppointmentsProductPage");
  const { openDemo } = useDemoModal();

  const stats: FluxPayStat[] = [
    {
      label: "",
      text: `${t("hero.channelsTitle")} ${t("hero.channelsLabel")}`,
      content: (
        <ChannelMarks title={t("hero.channelsTitle")} label={t("hero.channelsLabel")} />
      ),
    },
    {
      text: t("hero.conflictValue"),
      label: t("hero.conflictLabel"),
    },
    {
      text: t("hero.alwaysValue"),
      label: t("hero.alwaysLabel"),
    },
  ];

  return (
    <FluxPay
      className="appointments-flux-hero"
      badge={t("hero.badge")}
      titleLines={[t("hero.titleLine1"), t("hero.titleLine2")]}
      lead={t("hero.lead")}
      primaryAction={{
        label: t("ctaPrimary"),
        href: "#demo",
        onClick: (event) => {
          event.preventDefault();
          openDemo("appointments-hero");
        },
      }}
      secondaryAction={{
        label: t("ctaSecondary"),
        href: "/register",
      }}
      aside={<LiveBooking />}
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
