"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  CalendarClockIcon,
  MicIcon,
  RepeatIcon,
  SendIcon,
  SparklesIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { ctaActionMarkers } from "@/components/cta";
import { useDemoModal } from "@/components/demo";
import { ProductHeroFrame } from "@/components/products/shared/ProductHeroFrame";
import { Badge } from "@/components/reui/badge";
import FluxPay from "@/components/ui/fluxpay";
import { cn } from "@/lib/utils";

import "./campaigns-hero.css";

const CHANNELS = [
  { id: "whatsapp", kind: "chat", src: "/icons/platforms/whatsapp.png" },
  { id: "email", kind: "chat", src: "/icons/platforms/email.png" },
  { id: "sms", kind: "chat", src: "/icons/platforms/sms.png" },
  { id: "voice", kind: "voice" },
] as const;

const SEND_MODES = [
  { id: "once", Icon: SendIcon },
  { id: "recurring", Icon: RepeatIcon },
  { id: "scheduled", Icon: CalendarClockIcon },
] as const;

const WAVE = [6, 14, 9, 18, 11, 16, 8, 15, 10, 17, 7, 13] as const;
const ROTATE_MS = 2800;

type ChannelId = (typeof CHANNELS)[number]["id"];
type SendModeId = (typeof SEND_MODES)[number]["id"];

function VoiceWave({ active, label }: { active: boolean; label: string }) {
  return (
    <span
      className={cn("cp-live__bars", active && "is-on")}
      role="img"
      aria-label={label}
    >
      {WAVE.map((height, index) => (
        <i key={index} style={{ height: `${height}px` }} />
      ))}
    </span>
  );
}

function LiveRun() {
  const t = useTranslations("CampaignsProductPage.hero");
  const [channel, setChannel] = useState<ChannelId>("whatsapp");
  const [mode, setMode] = useState<SendModeId>("once");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    const timer = window.setInterval(() => {
      setMode((current) => {
        const index = SEND_MODES.findIndex((item) => item.id === current);
        return SEND_MODES[(index + 1) % SEND_MODES.length].id;
      });
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  const ActiveIcon =
    SEND_MODES.find((item) => item.id === mode)?.Icon ?? SendIcon;
  const isVoice = channel === "voice";
  const waveLive = isVoice && !paused;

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

      <div className="cp-live__modes" role="tablist" aria-label={t("modeTabs")}>
        {SEND_MODES.map(({ id, Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            className={cn("cp-live__mode", mode === id && "is-on")}
            aria-selected={mode === id}
            onClick={() => {
              setMode(id);
              setPaused(true);
            }}
          >
            <Icon aria-hidden="true" />
            {t(`modes.${id}.tab`)}
          </button>
        ))}
      </div>

      <div className="cp-live__channels" role="tablist" aria-label={t("channelTabs")}>
        {CHANNELS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            className={cn("cp-live__channel", channel === item.id && "is-on")}
            aria-selected={channel === item.id}
            onClick={() => {
              setChannel(item.id);
              setPaused(true);
            }}
          >
            {item.kind === "voice" ? (
              <span className="cp-live__channel-ai" aria-hidden="true">
                <SparklesIcon />
              </span>
            ) : (
              <Image src={item.src} alt="" width={16} height={16} />
            )}
            {t(`channels.${item.id}`)}
          </button>
        ))}
      </div>

      <div
        key={`${mode}-${channel}`}
        className="cp-live__body motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1 motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none"
      >
        {isVoice ? (
          <div className="cp-live__voice">
            <span className="cp-live__card-meta">
              <span>{t("recipient")}</span>
              <span aria-hidden="true">·</span>
              <span>{t("channels.voice")}</span>
            </span>
            <div className="cp-live__voice-row">
              <span className="cp-live__voice-mic" aria-hidden="true">
                <MicIcon />
              </span>
              <VoiceWave active={waveLive} label={t("messages.voiceWave")} />
              <span className="cp-live__voice-time tabular-nums">
                {t("messages.voiceDuration")}
              </span>
            </div>
          </div>
        ) : (
          <div className="cp-live__card">
            <span>{t("recipient")}</span>
            <p>{t(`messages.${channel}`)}</p>
          </div>
        )}

        <div className="cp-live__schedule">
          <span className="cp-live__schedule-icon" aria-hidden="true">
            <ActiveIcon />
          </span>
          <div className="cp-live__schedule-copy min-w-0">
            <strong>{t(`modes.${mode}.title`)}</strong>
            <span>{t(`modes.${mode}.detail`)}</span>
          </div>
          <Badge variant="info-light" radius="full" className="cp-live__tag">
            {t(`modes.${mode}.tag`)}
          </Badge>
        </div>
      </div>
    </article>
  );
}

export function CampaignsHero() {
  const t = useTranslations("CampaignsProductPage");
  const { openDemo } = useDemoModal();

  return (
    <ProductHeroFrame>
      <FluxPay
        artwork={false}
        className="campaigns-flux-hero"
        badge={t("hero.badge")}
        titleLines={[t("hero.titleLine1"), t("hero.titleLine2")]}
        titleLinesPhone={[t("hero.titleLinePhone1"), t("hero.titleLinePhone2")]}
        lead={t("hero.lead")}
        leadPhone={t("hero.leadPhone")}
        primaryAction={{
          label: t("ctaPrimary"),
          href: "#demo",
          ...ctaActionMarkers("demo", "hero-campaigns"),
          onClick: (event) => {
            event.preventDefault();
            openDemo("campaigns-hero");
          },
        }}
        secondaryAction={{
          label: t("ctaSecondary"),
          href: "/register",
          ...ctaActionMarkers("register", "hero-campaigns"),
        }}
        aside={<LiveRun />}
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
