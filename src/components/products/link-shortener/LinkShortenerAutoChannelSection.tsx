"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import {
  Link2Icon,
  RefreshCwIcon,
  SendIcon,
  ShieldCheckIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { BorderBeam } from "@/components/ui/border-beam";
import { BlurFade } from "@/components/ui/blur-fade";
import {
  getPlatformIconSrc,
  type PlatformIconId,
} from "@/config/platforms";
import { cn } from "@/lib/utils";

import "./link-shortener-sections.css";
import "./link-shortener-auto-channel.css";

const CHANNELS = [
  { id: "whatsapp", icon: "whatsapp", mode: "text" },
  { id: "email", icon: "email", mode: "email" },
  { id: "instagram", icon: "instagram", mode: "text" },
  { id: "messenger", icon: "messenger", mode: "text" },
  { id: "telegram", icon: "telegram", mode: "text" },
  { id: "line", icon: "line", mode: "text" },
  { id: "webchat", icon: "webchat", mode: "text" },
  { id: "googleBusiness", icon: "google-business", mode: "text" },
  { id: "sms", icon: "sms", mode: "text" },
] as const satisfies ReadonlyArray<{
  id: string;
  icon: PlatformIconId;
  mode: "email" | "text";
}>;

const KEEPS = {
  email: ["unsubscribe", "variable", "mailto"] as const,
  text: ["variable", "tel"] as const,
};

type ChannelId = (typeof CHANNELS)[number]["id"];
type Phase = "draft" | "sending" | "sent";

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

function KeepMark({ children }: { children: ReactNode }) {
  return <span className="ls-auto__keep">{children}</span>;
}

function VarMark({ children }: { children: ReactNode }) {
  return <span className="ls-auto__var">{children}</span>;
}

function UrlMark({
  long,
  short,
  phase,
  reduce,
}: {
  long: string;
  short: string;
  phase: Phase;
  reduce: boolean;
}) {
  if (phase === "sent") {
    return (
      <span className="ls-auto__url is-short">
        {reduce ? (
          short
        ) : (
          <BlurFade key={short} duration={0.35} offset={4} blur="3px" direction="up">
            {short}
          </BlurFade>
        )}
      </span>
    );
  }

  return (
    <span className={cn("ls-auto__url is-long", phase === "sending" && "is-morph")}>
      {long}
    </span>
  );
}

function EmailBody({
  phase,
  reduce,
  shortSlug,
}: {
  phase: Phase;
  reduce: boolean;
  shortSlug: string;
}) {
  const t = useTranslations("LinkShortenerProductPage.channels.parts.email");

  return (
    <p className="ls-auto__body">
      {t("greeting")}
      <VarMark>{t("varName")}</VarMark>
      {t("afterVar")}
      <UrlMark
        long={t("longUrl")}
        short={`https://omndr.link/${shortSlug}`}
        phase={phase}
        reduce={reduce}
      />
      {t("afterCampaign")}
      <KeepMark>{t("unsub")}</KeepMark>
      {t("afterUnsub")}
      <KeepMark>{t("mailto")}</KeepMark>
    </p>
  );
}

function TextBody({
  phase,
  reduce,
  shortSlug,
}: {
  phase: Phase;
  reduce: boolean;
  shortSlug: string;
}) {
  const t = useTranslations("LinkShortenerProductPage.channels.parts.text");

  return (
    <p className="ls-auto__body">
      {t("greeting")}
      <VarMark>{t("varName")}</VarMark>
      {t("afterVar")}
      <UrlMark
        long={t("longUrl")}
        short={`https://omndr.link/${shortSlug}`}
        phase={phase}
        reduce={reduce}
      />
      {t("afterUrl")}
      <KeepMark>{t("tel")}</KeepMark>
    </p>
  );
}

const SHORT_SLUG: Record<ChannelId, string> = {
  whatsapp: "w4a2p",
  email: "e8m1l",
  instagram: "i5g3m",
  messenger: "m2s8r",
  telegram: "t6g4m",
  line: "l1n3e",
  webchat: "c7h5t",
  googleBusiness: "g2b6z",
  sms: "s9m0s",
};

export function LinkShortenerAutoChannelSection() {
  const t = useTranslations("LinkShortenerProductPage.channels");
  const reduce = usePrefersReducedMotion();
  const [channel, setChannel] = useState<ChannelId>("whatsapp");
  const [phase, setPhase] = useState<Phase>("draft");

  const active = CHANNELS.find((item) => item.id === channel) ?? CHANNELS[0];
  const keepMode = active.mode;

  useEffect(() => {
    setPhase("draft");
  }, [channel]);

  useEffect(() => {
    if (phase !== "sending") return;
    const delay = reduce ? 0 : 720;
    const timer = window.setTimeout(() => setPhase("sent"), delay);
    return () => window.clearTimeout(timer);
  }, [phase, reduce]);

  const onSend = () => {
    if (phase === "sent") {
      setPhase("draft");
      return;
    }
    if (phase === "draft") {
      setPhase(reduce ? "sent" : "sending");
    }
  };

  const statusVariant =
    phase === "sent"
      ? "success-light"
      : phase === "sending"
        ? "primary-light"
        : "outline";

  return (
    <section
      id="link-shortener-channels"
      className="ls-section border-t border-line"
      aria-labelledby="link-shortener-channels-title"
    >
      <Container className="section">
        <div className="ls-stack">
          <header className="section-intro ls-copy">
            <p className="wa-section-label">
              <Link2Icon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="link-shortener-channels-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="ls-widget ls-auto" aria-label={t("widgetLabel")}>
            <div
              className="ls-auto__channels"
              role="tablist"
              aria-label={t("tabsLabel")}
            >
              {CHANNELS.map((item) => {
                const selected = channel === item.id;
                const src = getPlatformIconSrc(item.icon);
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={cn("ls-auto__channel", selected && "is-on")}
                    onClick={() => setChannel(item.id)}
                  >
                    {src ? (
                      <Image
                        src={src}
                        alt=""
                        width={16}
                        height={16}
                        className="ls-auto__channel-icon"
                        unoptimized
                      />
                    ) : null}
                    <span>{t(`tabs.${item.id}`)}</span>
                  </button>
                );
              })}
            </div>

            <article
              key={channel}
              className={cn("ls-auto__stage", phase === "sent" && "is-sent")}
              aria-live="polite"
            >
              {phase === "sent" && !reduce ? (
                <BorderBeam
                  size={80}
                  duration={8}
                  colorFrom="var(--ls-primary)"
                  colorTo="#a5b4fc"
                  borderWidth={1.5}
                />
              ) : null}

              <header className="ls-auto__head">
                <div className="ls-auto__head-copy">
                  <strong>{t(`panels.${channel}`)}</strong>
                  <p>{t("pipelineHint")}</p>
                </div>
                <Badge variant={statusVariant} radius="full">
                  {phase === "draft"
                    ? t("statusDraft")
                    : phase === "sending"
                      ? t("statusSending")
                      : t("statusSent")}
                </Badge>
              </header>

              <div className="ls-auto__message">
                {active.mode === "email" ? (
                  <EmailBody
                    phase={phase}
                    reduce={reduce}
                    shortSlug={SHORT_SLUG[channel]}
                  />
                ) : (
                  <TextBody
                    phase={phase}
                    reduce={reduce}
                    shortSlug={SHORT_SLUG[channel]}
                  />
                )}
              </div>

              <footer className="ls-auto__foot">
                <button
                  type="button"
                  className="ls-auto__send"
                  onClick={onSend}
                  disabled={phase === "sending"}
                  aria-busy={phase === "sending"}
                >
                  {phase === "sent" ? (
                    <>
                      <RefreshCwIcon aria-hidden="true" />
                      {t("replay")}
                    </>
                  ) : (
                    <>
                      <SendIcon aria-hidden="true" />
                      {t("send")}
                    </>
                  )}
                </button>
                <p className="ls-auto__note">{t("sendNote")}</p>
              </footer>
            </article>

            <ul className="ls-auto__keeps" aria-label={t("keepsLabel")}>
              {KEEPS[keepMode].map((id) => (
                <li key={id}>
                  <Badge variant="success-light" radius="full">
                    <ShieldCheckIcon aria-hidden="true" />
                    {t(`keeps.${id}`)}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
