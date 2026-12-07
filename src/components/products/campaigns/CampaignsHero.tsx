"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useDemoModal } from "@/components/demo";
import FluxPay, { type FluxPayStat } from "@/components/ui/fluxpay";
import { cn } from "@/lib/utils";

import "./campaigns-hero.css";

const CHANNELS = [
  { id: "whatsapp", src: "/icons/platforms/whatsapp.png" },
  { id: "email", src: "/icons/platforms/email.png" },
  { id: "sms", src: "/icons/platforms/sms.png" },
] as const;

const STAGES = ["sent", "delivered", "read", "replied"] as const;

type ChannelId = (typeof CHANNELS)[number]["id"];
type StageId = (typeof STAGES)[number];

function ChannelMarks({ title, label }: { title: string; label: string }) {
  return (
    <p className="campaigns-flux-sources">
      <span className="campaigns-flux-sources__marks" aria-hidden="true">
        {CHANNELS.map((mark) => (
          <Image key={mark.src} src={mark.src} alt="" width={28} height={28} />
        ))}
      </span>
      <span>
        <strong>{title}</strong>
        <span>{label}</span>
      </span>
    </p>
  );
}

function LiveRun() {
  const t = useTranslations("CampaignsProductPage.hero");
  const [channel, setChannel] = useState<ChannelId>("whatsapp");
  const [stage, setStage] = useState<StageId>("sent");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    const timer = window.setInterval(() => {
      setStage((current) => {
        const index = STAGES.indexOf(current);
        return STAGES[(index + 1) % STAGES.length];
      });
    }, 1600);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <article
      className="cp-live"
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
      <header className="cp-live__head">
        <strong>{t("previewTitle")}</strong>
        <span className="cp-live__dot" aria-hidden="true" />
      </header>
      <div className="cp-live__channels" role="tablist" aria-label={t("channelTabs")}>
        {CHANNELS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            className={cn("cp-live__channel", channel === item.id && "is-on")}
            aria-selected={channel === item.id}
            onClick={() => setChannel(item.id)}
          >
            <Image src={item.src} alt="" width={16} height={16} />
            {t(`channels.${item.id}`)}
          </button>
        ))}
      </div>
      <div className="cp-live__card">
        <span>{t("recipient")}</span>
        <p>{t(`messages.${channel}`)}</p>
      </div>
      <div className="cp-live__stages" role="group" aria-label={t("stageTabs")}>
        {STAGES.map((id) => (
          <button
            key={id}
            type="button"
            className={cn("cp-live__stage", stage === id && "is-on")}
            aria-pressed={stage === id}
            onClick={() => setStage(id)}
          >
            {t(`stages.${id}`)}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {t(`stages.${stage}`)}
      </p>
    </article>
  );
}

export function CampaignsHero() {
  const t = useTranslations("CampaignsProductPage");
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
      text: t("hero.stagesValue"),
      label: t("hero.stagesLabel"),
    },
    {
      text: t("hero.guardValue"),
      label: t("hero.guardLabel"),
    },
  ];

  return (
    <FluxPay
      className="campaigns-flux-hero"
      badge={t("hero.badge")}
      titleLines={[t("hero.titleLine1"), t("hero.titleLine2")]}
      lead={t("hero.lead")}
      primaryAction={{
        label: t("ctaPrimary"),
        href: "#demo",
        onClick: (event) => {
          event.preventDefault();
          openDemo("campaigns-hero");
        },
      }}
      secondaryAction={{
        label: t("ctaSecondary"),
        href: "/register",
      }}
      aside={<LiveRun />}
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
