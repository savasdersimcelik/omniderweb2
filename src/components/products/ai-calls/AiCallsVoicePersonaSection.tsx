"use client";

import { useState } from "react";
import { AudioLinesIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { BorderBeam } from "@/components/ui/border-beam";
import { cn } from "@/lib/utils";
import { VoiceWave } from "@/components/products/ai-calls/VoiceWave";

import "./ai-calls-sections.css";

const VOICES = ["lina", "atlas", "nova"] as const;
const SPEEDS = ["s10", "s115"] as const;
const LANGS = ["tr", "en", "de", "ar"] as const;
const CHANNELS = ["phone", "web"] as const;

type VoiceId = (typeof VOICES)[number];
type SpeedId = (typeof SPEEDS)[number];
type LangId = (typeof LANGS)[number];
type ChannelId = (typeof CHANNELS)[number];

export function AiCallsVoicePersonaSection() {
  const t = useTranslations("AiCallsProductPage.voice");
  const [voice, setVoice] = useState<VoiceId>("lina");
  const [speed, setSpeed] = useState<SpeedId>("s10");
  const [langs, setLangs] = useState<LangId[]>(["tr", "en"]);
  const [activeLang, setActiveLang] = useState<LangId>("tr");
  const [channel, setChannel] = useState<ChannelId>("phone");
  const [langError, setLangError] = useState(false);

  function toggleLang(id: LangId) {
    setLangs((current) => {
      if (current.includes(id)) {
        if (current.length === 1) {
          setLangError(true);
          return current;
        }
        const next = current.filter((item) => item !== id);
        if (activeLang === id) setActiveLang(next[0] ?? "tr");
        setLangError(false);
        return next;
      }
      setActiveLang(id);
      setLangError(false);
      return [...current, id];
    });
  }

  return (
    <section id="ai-calls-voice" className="ac-section border-t border-line" aria-labelledby="ai-calls-voice-title">
      <Container className="section">
        <div className="ac-split">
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

          <div className="ac-widget ac-board ac-board--beam">
            <BorderBeam
              className="motion-reduce:hidden"
              size={80}
              duration={8}
              colorFrom="#6366f1"
              colorTo="#4f46e5"
            />
            <div className="ac-field">
              <span id="ai-calls-voice-label">{t("voiceLabel")}</span>
              <div className="ac-row" role="radiogroup" aria-labelledby="ai-calls-voice-label">
                {VOICES.map((id) => (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    className={cn("ac-chip", voice === id && "is-on")}
                    aria-checked={voice === id}
                    onClick={() => setVoice(id)}
                  >
                    {t(`voices.${id}`)}
                  </button>
                ))}
              </div>
            </div>

            <div className="ac-field">
              <span id="ai-calls-speed-label">{t("speedLabel")}</span>
              <div className="ac-row" role="radiogroup" aria-labelledby="ai-calls-speed-label">
                {SPEEDS.map((id) => (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    className={cn("ac-chip", speed === id && "is-on")}
                    aria-checked={speed === id}
                    onClick={() => setSpeed(id)}
                  >
                    {t(`speeds.${id}`)}
                  </button>
                ))}
              </div>
            </div>

            <div className="ac-field">
              <span>{t("langLabel")}</span>
              <div className="ac-row">
                {LANGS.map((id) => (
                  <button
                    key={id}
                    type="button"
                    className={cn("ac-chip", langs.includes(id) && "is-on")}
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

            <div className="ac-field">
              <span id="ai-calls-channel-label">{t("channelLabel")}</span>
              <div className="ac-row" role="radiogroup" aria-labelledby="ai-calls-channel-label">
                {CHANNELS.map((id) => (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    className={cn("ac-chip", channel === id && "is-on")}
                    aria-checked={channel === id}
                    onClick={() => setChannel(id)}
                  >
                    {t(`channels.${id}`)}
                  </button>
                ))}
              </div>
            </div>

            <div className="ac-preview" aria-live="polite">
              <strong>{t(`channels.${channel}`)}</strong>
              <VoiceWave active label={t("waveLabel")} />
              <p>{t(`greetings.${activeLang}`)}</p>
              <span className="ac-kicker">
                {t("previewMeta", { voice: t(`voices.${voice}`), speed: t(`speeds.${speed}`) })}
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
