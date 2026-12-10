"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AudioLinesIcon, ChevronLeftIcon, ChevronRightIcon, GlobeIcon, PauseIcon, PhoneIcon, PlayIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";
import { SESERA_VOICES } from "@/components/products/ai-calls/seseraVoices";
import { usePrefersReducedMotion } from "@/components/products/ai-calls/usePrefersReducedMotion";

import "./ai-calls-sections.css";

const SPEEDS = ["s10", "s115"] as const;
const LANGS = ["tr", "en", "de", "ar"] as const;
const CHANNELS = ["phone", "web"] as const;
const METER = [28, 46, 62, 38, 72, 54, 84, 44, 68, 36, 78, 52, 90, 42, 64, 34, 76, 48, 58, 32, 70, 40, 86, 50, 66, 36, 80, 46, 60, 34, 74, 44, 68, 38, 82, 48] as const;

type SpeedId = (typeof SPEEDS)[number];
type LangId = (typeof LANGS)[number];
type ChannelId = (typeof CHANNELS)[number];

function voiceById(id: string) {
  return SESERA_VOICES.find((item) => item.id === id) ?? SESERA_VOICES[0];
}

function rateOf(speed: SpeedId) {
  return speed === "s115" ? 1.15 : 1;
}

function clockLabel(total: number) {
  const safe = Number.isFinite(total) ? Math.max(0, Math.floor(total)) : 0;
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function AiCallsVoicePersonaSection() {
  const t = useTranslations("AiCallsProductPage.voice");
  const locale = useLocale();
  const audioRef = useRef<HTMLAudioElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [voice, setVoice] = useState(SESERA_VOICES[0].id);
  const [speed, setSpeed] = useState<SpeedId>("s10");
  const [langs, setLangs] = useState<LangId[]>(["tr", "en"]);
  const [channel, setChannel] = useState<ChannelId>("phone");
  const [playing, setPlaying] = useState<string | null>(null);
  const [langError, setLangError] = useState(false);
  const [audioError, setAudioError] = useState(false);

  const syncEnds = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    setAtStart(rail.scrollLeft <= 2);
    setAtEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    syncEnds();
    rail?.addEventListener("scroll", syncEnds, { passive: true });
    window.addEventListener("resize", syncEnds);
    return () => {
      rail?.removeEventListener("scroll", syncEnds);
      window.removeEventListener("resize", syncEnds);
    };
  }, [syncEnds]);

  useEffect(() => {
    const board = boardRef.current;
    const audio = audioRef.current;
    if (!board || !audio) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          audio.pause();
          setPlaying(null);
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(board);
    const onHide = () => {
      if (document.hidden) {
        audio.pause();
        setPlaying(null);
      }
    };
    document.addEventListener("visibilitychange", onHide);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onHide);
    };
  }, []);

  function paint(node: HTMLAudioElement | null, ratio = 0) {
    fillRef.current?.style.setProperty("transform", `scaleX(${ratio})`);
    if (!clockRef.current) return;
    if (!node || !Number.isFinite(node.duration)) {
      clockRef.current.textContent = "00:00";
      return;
    }
    clockRef.current.textContent = `${clockLabel(node.currentTime)} / ${clockLabel(node.duration)}`;
  }

  function start(id: string) {
    const audio = audioRef.current;
    const sample = voiceById(id);
    if (!audio) return;
    const url = new URL(sample.src, window.location.origin).href;
    setAudioError(false);
    setVoice(sample.id);
    if (audio.src !== url) {
      audio.src = url;
      paint(null);
    }
    audio.playbackRate = rateOf(speed);
    audio.play().then(
      () => setPlaying(sample.id),
      () => {
        setPlaying(null);
        setAudioError(true);
      },
    );
  }

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing === voice && !audio.paused) {
      audio.pause();
      setPlaying(null);
      return;
    }
    start(voice);
  }

  function chooseVoice(id: string) {
    if (playing) {
      start(id);
      return;
    }
    setVoice(id);
    paint(null);
  }

  function scrollRail(direction: -1 | 1) {
    const rail = railRef.current;
    const card = rail?.querySelector<HTMLElement>(".ac-persona");
    if (!rail || !card) return;
    const gap = Number.parseFloat(getComputedStyle(rail).columnGap || getComputedStyle(rail).gap || "0") || 0;
    rail.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: reduced ? "auto" : "smooth",
    });
  }

  function onRailKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const index = SESERA_VOICES.findIndex((item) => item.id === voice);
    const nextIndex = event.key === "Home"
      ? 0
      : event.key === "End"
        ? SESERA_VOICES.length - 1
        : event.key === "ArrowRight"
          ? Math.min(index + 1, SESERA_VOICES.length - 1)
          : Math.max(index - 1, 0);
    const next = SESERA_VOICES[nextIndex];
    if (!next || next.id === voice) return;
    chooseVoice(next.id);
    const card = railRef.current?.querySelector<HTMLButtonElement>(`[data-voice-id="${next.id}"]`);
    card?.focus();
    card?.scrollIntoView({ inline: "nearest", block: "nearest", behavior: reduced ? "auto" : "smooth" });
  }

  function chooseSpeed(id: SpeedId) {
    setSpeed(id);
    const audio = audioRef.current;
    if (audio) audio.playbackRate = rateOf(id);
  }

  function toggleLang(id: LangId) {
    setLangs((current) => {
      if (current.includes(id)) {
        if (current.length === 1) {
          setLangError(true);
          return current;
        }
        setLangError(false);
        return current.filter((item) => item !== id);
      }
      setLangError(false);
      return [...current, id];
    });
  }

  const live = playing === voice;
  const selected = voiceById(voice);
  const greetingLang = locale === "tr" ? "tr" : "en";

  return (
    <section id="ai-calls-voice" className="ac-section ac-section--voice border-t border-line" aria-labelledby="ai-calls-voice-title">
      <Container className="section">
        <div className="ac-stack">
          <header className="section-intro ac-copy">
            <p className="wa-section-label">
              <AudioLinesIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="ai-calls-voice-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty ac-voice-lead">{t("subtitle")}</p>
          </header>

          <div ref={boardRef} className={cn("ac-stage", live && "is-live")}>
            <div className="ac-stage__top">
            <div className="ac-stage__player">
            <div className="ac-stage__now">
              <button
                type="button"
                className="ac-stage__play"
                aria-pressed={live}
                aria-label={live ? t("pause") : t("play", { voice: selected.name })}
                onClick={togglePlay}
              >
                {live ? <PauseIcon aria-hidden="true" /> : <PlayIcon aria-hidden="true" />}
              </button>
              <div className="ac-stage__who">
                <p className="ac-stage__meta">
                  <span className="ac-kicker">{t("voiceLabel")}</span>
                  <span ref={clockRef} className="ac-stage__clock tabular-nums">
                    00:00
                  </span>
                </p>
                <p className="ac-stage__name">{selected.name}</p>
                <p className="ac-stage__trait">{selected.description}</p>
              </div>
            </div>

            <p className="ac-stage__quote">{t(`greetings.${greetingLang}`)}</p>

            <div className="ac-stage__meter" role="img" aria-label={t("waveLabel")}>
              {METER.map((height, index) => (
                <i key={index} style={{ height: `${height}%` }} />
              ))}
            </div>
            <span className="ac-stage__track" aria-hidden="true">
              <span ref={fillRef} />
            </span>

            {audioError ? (
              <p className="ac-alert" role="alert">
                {t("audioError")}{" "}
                <button type="button" className="ac-text-btn" onClick={() => start(voice)}>
                  {t("retry")}
                </button>
              </p>
            ) : null}
            </div>

            <div className="ac-stage__dock">
              <div className="ac-stage__group">
                <span id="ai-calls-speed-label">{t("speedLabel")}</span>
                <div className="ac-seg" role="radiogroup" aria-labelledby="ai-calls-speed-label">
                  {SPEEDS.map((id) => (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={speed === id}
                      onClick={() => chooseSpeed(id)}
                    >
                      {t(`speeds.${id}`)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="ac-stage__group">
                <span id="ai-calls-channel-label">{t("channelLabel")}</span>
                <div className="ac-seg" role="radiogroup" aria-labelledby="ai-calls-channel-label">
                  {CHANNELS.map((id) => {
                    const Icon = id === "phone" ? PhoneIcon : GlobeIcon;
                    return (
                      <button
                        key={id}
                        type="button"
                        role="radio"
                        aria-checked={channel === id}
                        onClick={() => setChannel(id)}
                      >
                        <Icon aria-hidden="true" />
                        {t(`channels.${id}`)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="ac-stage__group">
                <span>{t("langLabel")}</span>
                <div className="ac-seg">
                  {LANGS.map((id) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={langs.includes(id)}
                      onClick={() => toggleLang(id)}
                    >
                      {t(`langs.${id}`)}
                    </button>
                  ))}
                </div>
                {langError ? (
                  <p className="ac-alert" role="alert">
                    {t("langError")}
                  </p>
                ) : null}
              </div>
            </div>
            </div>

            <div className="ac-stage__profiles">
            <div className="ac-rail-head">
              <span id="ai-calls-voice-label" className="ac-kicker">
                {t("voiceLabel")}
              </span>
              <div className="ac-rail-nav">
                <button type="button" aria-label={t("previous")} disabled={atStart} onClick={() => scrollRail(-1)}>
                  <ChevronLeftIcon aria-hidden="true" />
                </button>
                <button type="button" aria-label={t("next")} disabled={atEnd} onClick={() => scrollRail(1)}>
                  <ChevronRightIcon aria-hidden="true" />
                </button>
              </div>
            </div>
            <div
              ref={railRef}
              className="ac-rail"
              role="radiogroup"
              aria-labelledby="ai-calls-voice-label"
              onKeyDown={onRailKey}
            >
              {SESERA_VOICES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  data-voice-id={item.id}
                  data-gender={item.gender}
                  className="ac-persona"
                  aria-checked={voice === item.id}
                  tabIndex={voice === item.id ? 0 : -1}
                  onClick={() => chooseVoice(item.id)}
                >
                  <span className="ac-persona__mark" aria-hidden="true">
                    {item.name.slice(0, 1)}
                  </span>
                  <span className="ac-persona__copy">
                    <span className="ac-persona__name">{item.name}</span>
                    <span className="ac-persona__trait">{item.description}</span>
                  </span>
                </button>
              ))}
            </div>
            </div>

            <audio
              ref={audioRef}
              preload="none"
              hidden
              onLoadedMetadata={(event) => paint(event.currentTarget, 0)}
              onTimeUpdate={(event) => {
                const node = event.currentTarget;
                paint(node, node.duration ? node.currentTime / node.duration : 0);
              }}
              onEnded={(event) => {
                setPlaying(null);
                paint(event.currentTarget, 0);
              }}
              onError={() => {
                setPlaying(null);
                setAudioError(true);
              }}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
