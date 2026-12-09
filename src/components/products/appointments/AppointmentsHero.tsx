"use client";

import { useEffect, useState } from "react";
import { MicIcon, SparklesIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { ctaActionMarkers } from "@/components/cta";
import { useDemoModal } from "@/components/demo";
import { ProductHeroFrame } from "@/components/products/shared/ProductHeroFrame";
import FluxPay, { type FluxPayStat } from "@/components/ui/fluxpay";
import { cn } from "@/lib/utils";

import "./appointments-hero.css";

const CHANNEL_MARKS = [
  { src: "/icons/platforms/whatsapp.png", label: "WhatsApp" },
  { src: "/icons/platforms/instagram.png", label: "Instagram" },
  { src: "/icons/platforms/webchat.svg", label: "Webchat" },
] as const;

const BOOKING_CHANNELS = [
  { id: "whatsapp", kind: "chat", icon: "/icons/platforms/whatsapp.png" },
  { id: "instagram", kind: "chat", icon: "/icons/platforms/instagram.png" },
  { id: "webchat", kind: "chat", icon: "/icons/platforms/webchat.svg" },
  { id: "voice", kind: "voice" },
] as const;

const SLOTS = ["14:30", "15:00", "16:00"] as const;
const WAVE = [6, 14, 9, 18, 11, 16, 8, 15, 10, 17, 7, 13] as const;
const ROTATE_MS = 2800;

type BookingChannelId = (typeof BOOKING_CHANNELS)[number]["id"];

function ChannelMarks({ label }: { label: string }) {
  return (
    <p className="appointments-flux-sources">
      <span className="appointments-flux-sources__marks" aria-hidden="true">
        {CHANNEL_MARKS.map((mark) => (
          <img key={mark.src} src={mark.src} alt="" width={28} height={28} />
        ))}
        <span className="appointments-flux-sources__ai" title="AI Voice">
          <SparklesIcon />
        </span>
      </span>
      <span className="sr-only">{label}</span>
    </p>
  );
}

function VoiceWave({
  active,
  label,
}: {
  active: boolean;
  label: string;
}) {
  return (
    <span
      className={cn("ap-live__bars", active && "is-on")}
      role="img"
      aria-label={label}
    >
      {WAVE.map((height, index) => (
        <i key={index} style={{ height: `${height}px` }} />
      ))}
    </span>
  );
}

function VoiceBubble({
  who,
  platform,
  duration,
  active,
  tone,
  waveLabel,
}: {
  who: string;
  platform: string;
  duration: string;
  active: boolean;
  tone: "inbound" | "reply";
  waveLabel: string;
}) {
  return (
    <div className={cn("ap-live__voice", tone === "reply" && "is-reply")}>
      <span className="ap-live__msg-meta">
        <span>{who}</span>
        <span aria-hidden="true">·</span>
        <span>{platform}</span>
      </span>
      <div className="ap-live__voice-row">
        <span className="ap-live__voice-mic" aria-hidden="true">
          <MicIcon />
        </span>
        <VoiceWave active={active} label={waveLabel} />
        <span className="ap-live__voice-time tabular-nums">{duration}</span>
      </div>
    </div>
  );
}

function LiveBooking() {
  const t = useTranslations("AppointmentsProductPage.hero");
  const [channelIndex, setChannelIndex] = useState(0);
  const [selected, setSelected] = useState<(typeof SLOTS)[number]>("15:00");
  const [confirmedOn, setConfirmedOn] = useState(false);
  const [paused, setPaused] = useState(false);

  const channel = BOOKING_CHANNELS[channelIndex];
  const isVoice = channel.kind === "voice";
  const channelId = channel.id as BookingChannelId;
  const waveLive = !paused && (isVoice || confirmedOn);

  useEffect(() => {
    if (paused) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    const timer = window.setInterval(() => {
      setChannelIndex((i) => (i + 1) % BOOKING_CHANNELS.length);
      setConfirmedOn(false);
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    if (paused || confirmedOn) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setTimeout(
      () => setConfirmedOn(true),
      media.matches ? 0 : 1400,
    );
    return () => window.clearTimeout(timer);
  }, [paused, confirmedOn, channelIndex]);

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
        {isVoice ? (
          <span className="ap-live__head-ai" aria-hidden="true">
            <SparklesIcon />
          </span>
        ) : (
          <img src={channel.icon} alt="" width={24} height={24} />
        )}
        <div className="ap-live__head-copy min-w-0">
          <strong>{t("previewTitle")}</strong>
          <span>{t(`bookings.${channelId}.platform`)}</span>
        </div>
        <span className="ap-live__dot" aria-hidden="true" />
      </header>

      <div
        key={channelId}
        className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1 motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none"
      >
        {isVoice ? (
          <VoiceBubble
            who={t("bookings.voice.customer")}
            platform={t("bookings.voice.platform")}
            duration={t("bookings.voice.duration")}
            active={waveLive}
            tone="inbound"
            waveLabel={t("bookings.voice.waveLabel")}
          />
        ) : (
          <div className="ap-live__msg">
            <span className="ap-live__msg-meta">
              <span>{t(`bookings.${channelId}.customer`)}</span>
              <span aria-hidden="true">·</span>
              <span>{t(`bookings.${channelId}.platform`)}</span>
            </span>
            <p>{t(`bookings.${channelId}.message`)}</p>
          </div>
        )}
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
              setPaused(true);
            }}
          >
            {slot}
          </button>
        ))}
      </div>

      <div
        className={cn(
          isVoice ? "ap-live__confirm-voice" : "ap-live__confirm",
          confirmedOn && "is-on",
        )}
        aria-live="polite"
      >
        {isVoice ? (
          <>
            <span className="sr-only">
              {t("confirmed")}.{" "}
              {t("confirmedDetail", {
                time: selected,
                platform: t("bookings.voice.platform"),
              })}
            </span>
            <VoiceBubble
              who={t("bookings.voice.assistant")}
              platform={t("confirmed")}
              duration={t("bookings.voice.replyDuration")}
              active={confirmedOn && !paused}
              tone="reply"
              waveLabel={t("bookings.voice.replyWaveLabel")}
            />
          </>
        ) : (
          <>
            <strong>{t("confirmed")}</strong>
            <span>
              {t("confirmedDetail", {
                time: selected,
                platform: t(`bookings.${channelId}.platform`),
              })}
            </span>
          </>
        )}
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
      text: t("hero.channelsLabel"),
      content: <ChannelMarks label={t("hero.channelsLabel")} />,
    },
    {
      text: t("hero.syncValue"),
      label: t("hero.syncLabel"),
    },
    {
      text: t("hero.alwaysValue"),
      label: t("hero.alwaysLabel"),
    },
  ];

  return (
    <ProductHeroFrame>
      <FluxPay
        artwork={false}
        className="appointments-flux-hero"
        badge={t("hero.badge")}
        titleLines={[t("hero.titleLine1"), t("hero.titleLine2")]}
        titleLinesPhone={[t("hero.titleLinePhone1"), t("hero.titleLinePhone2")]}
        lead={t("hero.lead")}
        leadPhone={t("hero.leadPhone")}
        primaryAction={{
          label: t("ctaPrimary"),
          href: "#demo",
          ...ctaActionMarkers("demo", "hero-appointments"),
          onClick: (event) => {
            event.preventDefault();
            openDemo("appointments-hero");
          },
        }}
        secondaryAction={{
          label: t("ctaSecondary"),
          href: "/register",
          ...ctaActionMarkers("register", "hero-appointments"),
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
        }}
      />
    </ProductHeroFrame>
  );
}
