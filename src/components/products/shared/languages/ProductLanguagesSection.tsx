"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentType,
  type KeyboardEvent,
} from "react";
import Image from "next/image";
import {
  BotIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  GlobeIcon,
  LanguagesIcon,
  MessageCircleIcon,
  ScanSearchIcon,
  SparklesIcon,
  WaypointsIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./languages-theme.css";

type ProductLanguageKind =
  | "message"
  | "email"
  | "comments"
  | "appointments"
  | "campaigns"
  | "ai-calls"
  | "link-shortener"
  | "marketplace";

type LangKey = (typeof LANG_ORDER)[number];

type LanguageEntry = {
  key: LangKey;
  code: string;
  language: string;
  city: string;
  customer: string;
  ai: string;
  personName: string;
  personRole: string;
  avatar: string;
  rtl: boolean;
};

/** Balanced global order starting with Turkish for TR readers, smooth flow across regions. */
const LANG_ORDER = [
  "tr",
  "en",
  "de",
  "fr",
  "es",
  "ar",
  "ru",
  "ja",
  "zh",
  "it",
  "pt",
  "br",
  "kz",
  "uz",
  "eg",
  "mx",
  "ng",
  "ke",
  "za",
] as const;

const RTL_KEYS = new Set<string>(["ar", "eg"]);

const AUTOPLAY_MS = 4500;

const HINTS = [
  { key: "detect", Icon: ScanSearchIcon },
  { key: "match", Icon: MessageCircleIcon },
  { key: "noSwitch", Icon: BotIcon },
  { key: "channels", Icon: WaypointsIcon },
] as const satisfies ReadonlyArray<{
  key: "detect" | "match" | "noSwitch" | "channels";
  Icon: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }>;
}>;

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) {
    return () => {};
  }
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

const TITLE_IDS: Record<ProductLanguageKind, string> = {
  message: "messaging-languages-title",
  email: "email-languages-title",
  comments: "comments-languages-title",
  appointments: "appointments-languages-title",
  campaigns: "campaigns-languages-title",
  "ai-calls": "ai-calls-languages-title",
  "link-shortener": "link-shortener-languages-title",
  marketplace: "marketplace-languages-title",
};

export function ProductLanguagesSection({
  kind,
}: {
  kind: ProductLanguageKind;
}) {
  const messaging = useTranslations("MessagingProductPage.languages");
  const email = useTranslations("EmailProductPage.languages");
  const comments = useTranslations("CommentsProductPage.languages");
  const appointments = useTranslations("AppointmentsProductPage.languages");
  const campaigns = useTranslations("CampaignsProductPage.languages");
  const aiCalls = useTranslations("AiCallsProductPage.languages");
  const linkShortener = useTranslations("LinkShortenerProductPage.languages");
  const marketplace = useTranslations("MarketplaceProductPage.languages");

  const t =
    kind === "email"
      ? email
      : kind === "comments"
        ? comments
        : kind === "appointments"
          ? appointments
          : kind === "campaigns"
            ? campaigns
            : kind === "ai-calls"
              ? aiCalls
              : kind === "link-shortener"
                ? linkShortener
                : kind === "marketplace"
                  ? marketplace
                  : messaging;

  const titleId = TITLE_IDS[kind];

  const items = useMemo<LanguageEntry[]>(
    () =>
      LANG_ORDER.map((key) => ({
        key,
        code: messaging(`langs.${key}.code`),
        language: messaging(`langs.${key}.name`),
        city: messaging(`langs.${key}.city`),
        customer: messaging(`langs.${key}.customer`),
        ai: messaging(`langs.${key}.ai`),
        personName: messaging(`people.${key}.name`),
        personRole: messaging(`people.${key}.role`),
        avatar: `/images/messaging/languages/${key}.jpg`,
        rtl: RTL_KEYS.has(key),
      })),
    [messaging],
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const sectionRef = useRef<HTMLElement | null>(null);
  const chipRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const railRef = useRef<HTMLDivElement | null>(null);

  const active = items[activeIndex] ?? items[0];

  const uniqueLanguageCount = useMemo(
    () => new Set(items.map((item) => item.language)).size,
    [items],
  );

  // Only run autoplay timer when the section is visible in viewport.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isAutoPlaying = !isPaused && isVisible && !prefersReducedMotion;

  useEffect(() => {
    if (!isAutoPlaying) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [isAutoPlaying, items.length]);

  // Keep active pill visible inside the horizontal mobile rail without scrolling the page.
  useEffect(() => {
    const rail = railRef.current;
    const chip = chipRefs.current[activeIndex];
    if (!rail || !chip) return;
    if (rail.scrollWidth <= rail.clientWidth) return;

    const chipLeft = chip.offsetLeft;
    const chipRight = chipLeft + chip.offsetWidth;
    const viewLeft = rail.scrollLeft;
    const viewRight = viewLeft + rail.clientWidth;

    if (chipLeft < viewLeft + 16) {
      rail.scrollTo({
        left: Math.max(0, chipLeft - 16),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    } else if (chipRight > viewRight - 16) {
      rail.scrollTo({
        left: chipRight - rail.clientWidth + 16,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  }, [activeIndex, prefersReducedMotion]);

  const selectIndex = useCallback(
    (next: number) => {
      const normalized = ((next % items.length) + items.length) % items.length;
      setActiveIndex(normalized);
    },
    [items.length],
  );

  const handleRailKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        const next = (activeIndex + 1) % items.length;
        setActiveIndex(next);
        chipRefs.current[next]?.focus();
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        const next = (activeIndex - 1 + items.length) % items.length;
        setActiveIndex(next);
        chipRefs.current[next]?.focus();
      } else if (event.key === "Home") {
        event.preventDefault();
        setActiveIndex(0);
        chipRefs.current[0]?.focus();
      } else if (event.key === "End") {
        event.preventDefault();
        const last = items.length - 1;
        setActiveIndex(last);
        chipRefs.current[last]?.focus();
      }
    },
    [activeIndex, items.length],
  );

  if (!active) return null;

  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(items.length).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      id="languages"
      className="pd-lang border-t border-line"
      aria-labelledby={titleId}
    >
      <Container className="section pd-lang__shell">
        <header className="section-intro pd-lang__header">
          <div>
            <p className="wa-section-label">
              <LanguagesIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id={titleId} className="heading-section mt-3">
              {t("title")}
            </h2>
          </div>
          <div>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </div>
        </header>

        <div
          className="pd-lang__stage"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          {/* Left / Top: Lightweight native language selector */}
          <div className="pd-lang__sidebar">
            <div className="pd-lang__sidebar-top">
              <span className="pd-lang__stat">
                <GlobeIcon className="size-3.5" aria-hidden="true" />
                <strong>{uniqueLanguageCount}</strong>{" "}
                {messaging("stats.languages")}
              </span>
              <span className="pd-lang__stat-dot" aria-hidden="true" />
              <span className="pd-lang__stat">
                <strong>{items.length}</strong>{" "}
                {messaging("stats.countries")}
              </span>
            </div>

            <div
              ref={railRef}
              role="tablist"
              aria-label={messaging("canvasLabel")}
              className="pd-lang__list"
              onKeyDown={handleRailKeyDown}
            >
              {items.map((item, index) => {
                const selected = index === activeIndex;
                return (
                  <button
                    key={item.key}
                    ref={(node) => {
                      chipRefs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`lang-tab-${kind}-${item.key}`}
                    aria-selected={selected}
                    aria-controls={`lang-panel-${kind}`}
                    tabIndex={selected ? 0 : -1}
                    aria-label={`${messaging("labels.pin")} ${item.city} (${item.language})`}
                    onClick={() => selectIndex(index)}
                    className={cn(
                      "pd-lang__chip",
                      selected && "pd-lang__chip--active",
                    )}
                  >
                    <span className="pd-lang__chip-code" aria-hidden="true">
                      {item.code}
                    </span>
                    <span className="pd-lang__chip-text">
                      <span className="pd-lang__chip-name">
                        {item.language}
                      </span>
                      <span className="pd-lang__chip-city">{item.city}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right / Bottom: Conversation preview */}
          <div
            id={`lang-panel-${kind}`}
            role="tabpanel"
            aria-labelledby={`lang-tab-${kind}-${active.key}`}
            className="pd-lang__preview"
          >
            <div className="pd-lang__preview-head">
              <div className="pd-lang__person">
                <Image
                  src={active.avatar}
                  alt={active.personName}
                  width={40}
                  height={40}
                  className="pd-lang__avatar"
                />
                <div className="pd-lang__person-copy">
                  <span className="pd-lang__person-name">
                    {active.personName}
                  </span>
                  <span className="pd-lang__person-meta">
                    {active.city} · {active.code}
                  </span>
                </div>
              </div>

              <span className="pd-lang__detect-pill">
                <ScanSearchIcon className="size-3.5" aria-hidden="true" />
                {active.language}
              </span>
            </div>

            <div
              key={active.key}
              className="pd-lang__thread"
              aria-live="polite"
            >
              {/* Customer bubble */}
              <div className="pd-lang__msg pd-lang__msg--customer">
                <div className="pd-lang__msg-meta">
                  <span>{active.personRole}</span>
                </div>
                <div
                  className="pd-lang__bubble pd-lang__bubble--customer"
                  dir={active.rtl ? "rtl" : "ltr"}
                >
                  {active.customer}
                </div>
              </div>

              {/* Omnider AI bubble */}
              <div className="pd-lang__msg pd-lang__msg--ai">
                <div className="pd-lang__msg-meta pd-lang__msg-meta--ai">
                  <span className="pd-lang__ai-badge" aria-hidden="true">
                    <SparklesIcon className="size-3" />
                  </span>
                  <span>{messaging("aiRole")}</span>
                </div>
                <div
                  className="pd-lang__bubble pd-lang__bubble--ai"
                  dir={active.rtl ? "rtl" : "ltr"}
                >
                  {active.ai}
                </div>
              </div>
            </div>

            <div className="pd-lang__preview-foot">
              <div className="pd-lang__progress" aria-hidden="true">
                <span
                  key={`${active.key}-${isAutoPlaying ? "run" : "pause"}`}
                  className={cn(
                    "pd-lang__progress-bar",
                    isAutoPlaying && "pd-lang__progress-bar--running",
                  )}
                  style={{
                    animationDuration: `${AUTOPLAY_MS}ms`,
                  }}
                />
              </div>

              <div className="pd-lang__nav">
                <span className="pd-lang__counter" aria-hidden="true">
                  {formattedIndex} / {formattedTotal}
                </span>
                <div className="pd-lang__nav-btns">
                  <button
                    type="button"
                    className="pd-lang__nav-btn"
                    aria-label={messaging("labels.previous")}
                    onClick={() => selectIndex(activeIndex - 1)}
                  >
                    <ChevronLeftIcon className="size-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="pd-lang__nav-btn"
                    aria-label={messaging("labels.next")}
                    onClick={() => selectIndex(activeIndex + 1)}
                  >
                    <ChevronRightIcon className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean 4-column feature strip below stage */}
        <ul className="pd-lang__hints" aria-label={t("pointsLabel")}>
          {HINTS.map(({ key, Icon }) => (
            <li key={key} className="pd-lang__hint">
              <span className="pd-lang__hint-icon" aria-hidden="true">
                <Icon className="size-4" />
              </span>
              <span className="pd-lang__hint-copy">
                <span className="pd-lang__hint-title">
                  {t(`points.${key}.title`)}
                </span>
                <span className="pd-lang__hint-desc">
                  {t(`points.${key}.desc`)}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
