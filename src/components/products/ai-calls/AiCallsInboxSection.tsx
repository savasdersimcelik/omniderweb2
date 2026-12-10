"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import {
  ChevronRightIcon,
  MicIcon,
  PhoneIcon,
  PhoneIncomingIcon,
  PhoneOffIcon,
  PhoneOutgoingIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import { CallFlag } from "./CallFlag";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

import "./ai-calls-sections.css";
import "./ai-calls-inbox.css";

const MODES = ["incoming", "ongoing", "transcript", "outbound"] as const;
type ModeId = (typeof MODES)[number];

const WAVE = [6, 12, 8, 16, 10, 18, 12, 20, 9, 15, 7, 14, 11, 18, 8, 12] as const;

type Line = { who: string; text: string };

export function AiCallsInboxSection() {
  const t = useTranslations("AiCallsProductPage.inbox");
  const [active, setActive] = useState<ModeId>("incoming");
  const [swapped, setSwapped] = useState(false);

  function select(id: ModeId) {
    if (id === active) return;
    setSwapped(true);
    setActive(id);
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const nextKey = event.key === "ArrowDown" || event.key === "ArrowRight";
    const prevKey = event.key === "ArrowUp" || event.key === "ArrowLeft";
    if (!nextKey && !prevKey && event.key !== "Home" && event.key !== "End") return;

    event.preventDefault();
    const last = MODES.length - 1;
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? last
          : nextKey
            ? (index + 1) % MODES.length
            : (index + last) % MODES.length;
    const id = MODES[next];
    select(id);
    document.getElementById(`ac-inbox-tab-${id}`)?.focus();
  }

  return (
    <section id="ai-calls-inbox" className="ac-section ac-section--inbox border-t border-line" aria-labelledby="ai-calls-inbox-title">
      <Container className="section">
        <header className="section-intro ac-copy">
          <p className="wa-section-label">
            <PhoneIncomingIcon aria-hidden="true" />
            {t("eyebrow")}
          </p>
          <h2 id="ai-calls-inbox-title" className="heading-section">
            {t("title")}
          </h2>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="ac-inbox__pair">
          <article className="ac-inbox__lead" data-tone="in">
            <div className="ac-inbox__lead-head">
              <span className="ac-inbox__mark" aria-hidden="true">
                <PhoneIncomingIcon />
              </span>
              <h3>{t("pair.incoming.title")}</h3>
            </div>
            <p>{t("pair.incoming.body")}</p>
          </article>
          <article className="ac-inbox__lead" data-tone="out">
            <div className="ac-inbox__lead-head">
              <span className="ac-inbox__mark" aria-hidden="true">
                <PhoneOutgoingIcon />
              </span>
              <h3>{t("pair.outgoing.title")}</h3>
            </div>
            <p>{t("pair.outgoing.body")}</p>
          </article>
        </div>

        <div className="ac-inbox__panel">
          <div className="ac-inbox__formats" role="tablist" aria-orientation="vertical" aria-labelledby="ai-calls-inbox-title">
            {MODES.map((id, index) => {
              const selected = id === active;
              return (
                <button
                  key={id}
                  id={`ac-inbox-tab-${id}`}
                  type="button"
                  role="tab"
                  className={cn("ac-inbox__format", selected && "is-active")}
                  aria-selected={selected}
                  aria-controls="ac-inbox-stage"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  <span className="ac-inbox__row">
                    <span className="ac-inbox__index">{String(index + 1).padStart(2, "0")}</span>
                    <span className="ac-inbox__body">
                      <span className="ac-inbox__label">{t(`labels.${id}`)}</span>
                      <span className="ac-inbox__detail" aria-hidden={!selected}>
                        <span>
                          <span className="ac-inbox__copy">{t(`cards.${id}`)}</span>
                        </span>
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div id="ac-inbox-stage" role="tabpanel" aria-labelledby={`ac-inbox-tab-${active}`} className="ac-inbox__stage">
            <div key={active} className={cn("ac-inbox__card", swapped && "is-swap")}>
              {active === "incoming" ? <IncomingCard /> : null}
              {active === "ongoing" ? <OngoingCard /> : null}
              {active === "transcript" ? <TranscriptCard /> : null}
              {active === "outbound" ? <OutboundCard /> : null}
            </div>
            <p className="sr-only" aria-live="polite">
              {t(`status.${active}`)}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function IncomingCard() {
  const t = useTranslations("AiCallsProductPage.inbox.widget");
  return (
    <article className="ac-call" aria-label={t("incoming.badge")}>
      <header className="ac-call__top">
        <p className="ac-call__place">
          <CallFlag code={t("incoming.flag")} className="ac-call__flag" />
          <span>{t("incoming.place")}</span>
        </p>
        <p className="ac-call__badge">
          <PhoneIncomingIcon aria-hidden="true" />
          {t("incoming.badge")}
        </p>
      </header>
      <Person name={t("incoming.caller")} phone={t("incoming.phone")} photo="/images/hero/trust/1.jpg">
        <span className="ac-call__btn is-go" aria-hidden="true">
          <PhoneIcon />
        </span>
        <span className="ac-call__btn is-stop" aria-hidden="true">
          <PhoneOffIcon />
        </span>
      </Person>
      <CardFoot id={t("incoming.id")} />
    </article>
  );
}

function clockStart(value: string) {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return 3;
  return Number(match[1]) * 60 + Number(match[2]);
}

function clockLabel(total: number) {
  const minutes = Math.floor(total / 60) % 60;
  const seconds = total % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function OngoingCard() {
  const t = useTranslations("AiCallsProductPage.inbox.widget");
  const reduced = usePrefersReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const [seconds, setSeconds] = useState(() => clockStart(t("ongoing.duration")));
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
      className={reduced ? "ac-call" : running ? "ac-call is-live" : "ac-call is-live is-paused"}
      aria-label={t("ongoing.recording")}
    >
      <header className="ac-call__top">
        <p className="ac-call__place">
          <CallFlag code={t("ongoing.flag")} className="ac-call__flag" />
          <span>{t("ongoing.place")}</span>
        </p>
        <p className="ac-call__time">
          <button
            type="button"
            className="ac-call__pause"
            aria-pressed={held}
            aria-label={held ? t("ongoing.resume") : t("ongoing.pause")}
            onClick={() => setHeld((value) => !value)}
          />
          <span className="tabular-nums">{reduced ? t("ongoing.duration") : clockLabel(seconds)}</span>
        </p>
      </header>
      <Person name={t("ongoing.caller")} phone={t("ongoing.phone")} photo="/images/hero/trust/1.jpg">
        <span className="ac-call__btn is-go" aria-hidden="true">
          <MicIcon />
        </span>
        <span className="ac-call__btn is-stop" aria-hidden="true">
          <PhoneOffIcon />
        </span>
      </Person>
      <div className="ac-call__record">
        <span className="ac-call__bars" role="img" aria-label={t("ongoing.wave")}>
          {WAVE.map((height, index) => (
            <i key={index} style={{ height: `${height}px` }} />
          ))}
        </span>
        <span>{t("ongoing.recording")}</span>
      </div>
      <CardFoot id={t("ongoing.id")} />
    </article>
  );
}

function TranscriptCard() {
  const t = useTranslations("AiCallsProductPage.inbox.widget");
  const lines = t.raw("transcript.lines") as Line[];
  return (
    <article className="ac-call ac-call--script" aria-label={t("transcript.ended")}>
      <CardFoot id={t("transcript.id")} />
      <div className="ac-call__ended">
        <div>
          <p className="ac-call__ended-title">{t("transcript.ended")}</p>
          <p className="ac-call__ended-meta">
            <span className="tabular-nums">{t("transcript.length")}</span>
            <span>{t("transcript.direction")}</span>
          </p>
        </div>
        <p className="ac-call__agent">{t("transcript.answered")}</p>
      </div>
      <div className="ac-call__player" aria-hidden="true">
        <span className="ac-call__play" />
        <span className="ac-call__track">
          <span />
        </span>
        <span className="tabular-nums">{t("transcript.length")}</span>
      </div>
      <div className="ac-call__lines">
        {lines.map((line) => (
          <p key={line.text}>
            <span>{line.who}</span>
            {line.text}
          </p>
        ))}
      </div>
    </article>
  );
}

function OutboundCard() {
  const t = useTranslations("AiCallsProductPage.inbox.widget");
  return (
    <article className="ac-call" aria-label={t("outbound.badge")}>
      <header className="ac-call__top">
        <p className="ac-call__place">
          <CallFlag code={t("outbound.flag")} className="ac-call__flag" />
          <span>{t("outbound.place")}</span>
        </p>
        <p className="ac-call__badge">
          <PhoneIcon aria-hidden="true" />
          {t("outbound.badge")}
        </p>
      </header>
      <Person name={t("outbound.caller")} phone={t("outbound.phone")} photo="/images/hero/trust/2.jpg">
        <span className="ac-call__btn is-go is-lg" aria-hidden="true">
          <PhoneIcon />
        </span>
      </Person>
      <CardFoot id={t("outbound.id")} />
    </article>
  );
}

function Person({
  name,
  phone,
  photo,
  children,
}: {
  name: string;
  phone: string;
  photo: string;
  children: ReactNode;
}) {
  return (
    <div className="ac-call__person">
      <img className="ac-call__avatar" src={photo} alt="" width={48} height={48} />
      <div className="ac-call__who">
        <p className="ac-call__name">{name}</p>
        <p className="ac-call__phone tabular-nums">{phone}</p>
      </div>
      <div className="ac-call__actions">{children}</div>
    </div>
  );
}

function CardFoot({ id }: { id: string }) {
  const t = useTranslations("AiCallsProductPage.inbox.widget");
  return (
    <footer className="ac-call__foot">
      <a href="#ai-calls-transcript">{t("thread")}</a>
      <a href="#ai-calls-transcript">
        {id}
        <ChevronRightIcon aria-hidden="true" />
      </a>
    </footer>
  );
}

