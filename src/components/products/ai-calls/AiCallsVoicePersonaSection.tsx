"use client";

import { useEffect, useRef, useState } from "react";
import { AudioLinesIcon, PauseIcon, PlayIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./ai-calls-sections.css";

const VOICES = ["lina", "atlas", "nova"] as const;
const SPEEDS = ["s10", "s115"] as const;
const SAMPLE_LANGS = ["tr", "en"] as const;
const LANGS = ["tr", "en", "de", "ar"] as const;
const CHANNELS = ["phone", "web"] as const;
const METER = [28, 46, 62, 38, 72, 54, 84, 44, 68, 36, 78, 52, 90, 42, 64, 34, 76, 48, 58, 32, 70, 40, 86, 50, 66, 36, 80, 46, 60, 34, 74, 44, 68, 38, 82, 48] as const;

type VoiceId = (typeof VOICES)[number];
type SpeedId = (typeof SPEEDS)[number];
type SampleLang = (typeof SAMPLE_LANGS)[number];
type LangId = (typeof LANGS)[number];
type ChannelId = (typeof CHANNELS)[number];

const SAMPLES: Record<VoiceId, Record<SampleLang, string>> = {
  lina: { tr: "/audio/ai-calls/lina-tr.mp3", en: "/audio/ai-calls/lina-en.mp3" },
  atlas: { tr: "/audio/ai-calls/atlas-tr.mp3", en: "/audio/ai-calls/atlas-en.mp3" },
  nova: { tr: "/audio/ai-calls/nova-tr.mp3", en: "/audio/ai-calls/nova-en.mp3" },
};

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
  const [voice, setVoice] = useState<VoiceId>("lina");
  const [speed, setSpeed] = useState<SpeedId>("s10");
  const [sampleLang, setSampleLang] = useState<SampleLang>(locale === "tr" ? "tr" : "en");
  const [langs, setLangs] = useState<LangId[]>(["tr", "en"]);
  const [channel, setChannel] = useState<ChannelId>("phone");
  const [playing, setPlaying] = useState<VoiceId | null>(null);
  const [langError, setLangError] = useState(false);
  const [audioError, setAudioError] = useState(false);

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

  function start(id: VoiceId, lang: SampleLang) {
    const audio = audioRef.current;
    if (!audio) return;
    const url = new URL(SAMPLES[id][lang], window.location.origin).href;
    setAudioError(false);
    setVoice(id);
    if (audio.src !== url) {
      audio.src = url;
      paint(null);
    }
    audio.playbackRate = rateOf(speed);
    audio.play().then(
      () => setPlaying(id),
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
    start(voice, sampleLang);
  }

  function chooseVoice(id: VoiceId) {
    if (playing) {
      start(id, sampleLang);
      return;
    }
    setVoice(id);
    paint(null);
  }

  function chooseSampleLang(lang: SampleLang) {
    setSampleLang(lang);
    if (playing) start(playing, lang);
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

  return (
    <section id="ai-calls-voice" className="ac-section border-t border-line" aria-labelledby="ai-calls-voice-title">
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
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div ref={boardRef} className={cn("ac-stage", live && "is-live")}>
            <div className="ac-stage__now">
              <button
                type="button"
                className="ac-stage__play"
                aria-pressed={live}
                aria-label={live ? t("pause") : t("play", { voice: t(`voices.${voice}`) })}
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
                <p className="ac-stage__name">{t(`voices.${voice}`)}</p>
                <p className="ac-stage__trait">{t(`traits.${voice}`)}</p>
              </div>
            </div>

            <p className="ac-stage__quote">{t(`greetings.${sampleLang}`)}</p>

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
                <button type="button" className="ac-text-btn" onClick={() => start(voice, sampleLang)}>
                  {t("retry")}
                </button>
              </p>
            ) : null}

            <div className="ac-stage__voices" role="radiogroup" aria-labelledby="ai-calls-voice-label">
              <span id="ai-calls-voice-label" className="sr-only">
                {t("voiceLabel")}
              </span>
              {VOICES.map((id) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  data-voice={id}
                  className="ac-persona"
                  aria-checked={voice === id}
                  onClick={() => chooseVoice(id)}
                >
                  <span className="ac-persona__mark" aria-hidden="true">
                    {t(`voices.${id}`).slice(0, 1)}
                  </span>
                  <span className="ac-persona__copy">
                    <span className="ac-persona__name">{t(`voices.${id}`)}</span>
                    <span className="ac-persona__trait">{t(`traits.${id}`)}</span>
                  </span>
                </button>
              ))}
            </div>

            <div className="ac-stage__dock">
              <div className="ac-stage__group">
                <span id="ai-calls-sample-label">{t("sampleLangLabel")}</span>
                <div className="ac-seg" role="radiogroup" aria-labelledby="ai-calls-sample-label">
                  {SAMPLE_LANGS.map((id) => (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={sampleLang === id}
                      onClick={() => chooseSampleLang(id)}
                    >
                      {t(`langs.${id}`)}
                    </button>
                  ))}
                </div>
              </div>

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
                  {CHANNELS.map((id) => (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={channel === id}
                      onClick={() => setChannel(id)}
                    >
                      {t(`channels.${id}`)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="ac-stage__group ac-stage__group--langs">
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
