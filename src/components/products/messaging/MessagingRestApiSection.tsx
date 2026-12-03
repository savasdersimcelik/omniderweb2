"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import {
  BoxesIcon,
  Building2Icon,
  Code2Icon,
  MailIcon,
  MessageCircleIcon,
  SmartphoneIcon,
} from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { cn } from "@/lib/utils";
import "./messaging-rest-api.css";

const SOURCE_KEYS = ["crm", "erp", "app"] as const;
const CHANNEL_KEYS = ["whatsapp", "email", "sms"] as const;
const STEP_KEYS = ["trigger", "api", "deliver"] as const;

type SourceKey = (typeof SOURCE_KEYS)[number];
type ChannelKey = (typeof CHANNEL_KEYS)[number];

const SOURCE_ACCENT: Record<SourceKey, string> = {
  crm: "#FF7A59",
  erp: "#0F9D58",
  app: "#4f46e5",
};

const CHANNEL_ACCENT: Record<ChannelKey, string> = {
  whatsapp: "#25D366",
  email: "#EA4335",
  sms: "#0EA5E9",
};

function subscribeMediaQuery(query: string, onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function useMediaQuery(query: string, serverFallback = false): boolean {
  return useSyncExternalStore(
    (onChange) => subscribeMediaQuery(query, onChange),
    () => window.matchMedia(query).matches,
    () => serverFallback,
  );
}

function FlowCard({
  children,
  className,
  active,
  accent,
  label,
  cardRef,
}: {
  children: ReactNode;
  className?: string;
  active?: boolean;
  accent?: string;
  label: string;
  cardRef?: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={cardRef}
      role="img"
      aria-label={label}
      tabIndex={0}
      className={cn(
        "messaging-rest-api__card",
        active && "messaging-rest-api__card--active",
        className,
      )}
      style={
        accent ? ({ "--mra-accent": accent } as CSSProperties) : undefined
      }
    >
      {children}
      <span className="messaging-rest-api__card-label">{label}</span>
    </div>
  );
}

function SourceGlyph({ id }: { id: SourceKey }) {
  const Icon =
    id === "crm" ? Building2Icon : id === "erp" ? BoxesIcon : Code2Icon;
  return (
    <span
      className="messaging-rest-api__glyph"
      style={{ background: SOURCE_ACCENT[id] }}
      aria-hidden="true"
    >
      <Icon className="size-3.5" />
    </span>
  );
}

function ChannelGlyph({ id }: { id: ChannelKey }) {
  if (id === "whatsapp") {
    return (
      <PlatformIcon name="whatsapp" size={20} frameClassName="h-8 w-8" />
    );
  }
  if (id === "email") {
    return (
      <span
        className="messaging-rest-api__glyph"
        style={{ background: CHANNEL_ACCENT.email }}
        aria-hidden="true"
      >
        <MailIcon className="size-3.5" />
      </span>
    );
  }
  return (
    <span
      className="messaging-rest-api__glyph"
      style={{ background: CHANNEL_ACCENT.sms }}
      aria-hidden="true"
    >
      <SmartphoneIcon className="size-3.5" />
    </span>
  );
}

export function MessagingRestApiSection() {
  const t = useTranslations("MessagingProductPage.restApi");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const desktop = useMediaQuery("(min-width: 720px)");
  const showBeams = desktop && !reduced;

  const stageRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);

  const crmRef = useRef<HTMLDivElement>(null);
  const erpRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<HTMLDivElement>(null);

  const waRef = useRef<HTMLDivElement>(null);
  const emailRef = useRef<HTMLDivElement>(null);
  const smsRef = useRef<HTMLDivElement>(null);

  const sourceRefMap = {
    crm: crmRef,
    erp: erpRef,
    app: appRef,
  } as const satisfies Record<SourceKey, RefObject<HTMLDivElement | null>>;

  const channelRefMap = {
    whatsapp: waRef,
    email: emailRef,
    sms: smsRef,
  } as const satisfies Record<ChannelKey, RefObject<HTMLDivElement | null>>;

  const [step, setStep] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver !== "function") return;
    const io = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !inView) return;
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % CHANNEL_KEYS.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [reduced, inView]);

  const activeSource = SOURCE_KEYS[step % SOURCE_KEYS.length];
  const activeChannel = CHANNEL_KEYS[step];
  const activeSourceRef = sourceRefMap[activeSource];
  const activeChannelRef = channelRefMap[activeChannel];

  return (
    <section
      id="rest-api"
      className="messaging-rest-api border-t border-line"
      aria-labelledby="messaging-rest-api-title"
    >
      <Container className="section">
        <header className="messaging-rest-api__header">
          <div>
            <p className="wa-section-label">
              <MessageCircleIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2
              id="messaging-rest-api-title"
              className="heading-section mt-3 text-balance"
            >
              {t("title")}
            </h2>
          </div>
          <div>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </div>
        </header>

        <div className="messaging-rest-api__stage">
          <div
            ref={stageRef}
            className="messaging-rest-api__flow"
            aria-label={t("hubLabel")}
          >
            <div className="messaging-rest-api__col messaging-rest-api__col--sources">
              <p className="messaging-rest-api__col-label">
                {t("sourcesLabel")}
              </p>
              {SOURCE_KEYS.map((key) => (
                <FlowCard
                  key={key}
                  label={t(`sources.${key}`)}
                  accent={SOURCE_ACCENT[key]}
                  active={!reduced && activeSource === key}
                  cardRef={sourceRefMap[key]}
                >
                  <SourceGlyph id={key} />
                </FlowCard>
              ))}
            </div>

            <div className="messaging-rest-api__col messaging-rest-api__col--hub">
              <FlowCard
                className="messaging-rest-api__card--hub"
                label={t("hubLabel")}
                cardRef={hubRef}
              >
                <Image
                  src="/icons/icon-192.png"
                  alt=""
                  width={38}
                  height={38}
                  className="messaging-rest-api__hub-mark"
                />
              </FlowCard>

              <div className="messaging-rest-api__request" aria-live="polite">
                <p className="messaging-rest-api__request-label">
                  {t("requestLabel")}
                </p>
                <p className="messaging-rest-api__request-line">
                  <span className="messaging-rest-api__method">
                    {t(`calls.${activeChannel}.method`)}
                  </span>
                  <span className="messaging-rest-api__path">
                    {t(`calls.${activeChannel}.path`)}
                  </span>
                </p>
                <p className="messaging-rest-api__preview">
                  {t(`calls.${activeChannel}.preview`)}
                </p>
              </div>
            </div>

            <div className="messaging-rest-api__col messaging-rest-api__col--channels">
              <p className="messaging-rest-api__col-label">
                {t("channelsLabel")}
              </p>
              {CHANNEL_KEYS.map((key) => (
                <FlowCard
                  key={key}
                  label={t(`channels.${key}`)}
                  accent={CHANNEL_ACCENT[key]}
                  active={!reduced && activeChannel === key}
                  cardRef={channelRefMap[key]}
                >
                  <ChannelGlyph id={key} />
                </FlowCard>
              ))}
            </div>

            <p
              className="messaging-rest-api__status"
              data-active={!reduced && inView ? "true" : "false"}
              aria-live="polite"
            >
              {reduced || !inView
                ? t("syncIdle")
                : t("syncFlow", {
                    from: t(`sources.${activeSource}`),
                    to: t(`channels.${activeChannel}`),
                  })}
            </p>

            {showBeams && inView ? (
              <>
                <AnimatedBeam
                  key={`in-${activeSource}`}
                  containerRef={stageRef}
                  fromRef={activeSourceRef}
                  toRef={hubRef}
                  curvature={24}
                  delay={0.1}
                  duration={3.4}
                  pathColor="color-mix(in srgb, var(--mra-primary) 20%, #cbd5e1)"
                  gradientStartColor={SOURCE_ACCENT[activeSource]}
                  gradientStopColor="var(--mra-primary)"
                />
                <AnimatedBeam
                  key={`out-${activeChannel}`}
                  containerRef={stageRef}
                  fromRef={hubRef}
                  toRef={activeChannelRef}
                  curvature={-24}
                  delay={0.45}
                  duration={3.4}
                  pathColor="color-mix(in srgb, var(--mra-primary) 20%, #cbd5e1)"
                  gradientStartColor="var(--mra-primary)"
                  gradientStopColor={CHANNEL_ACCENT[activeChannel]}
                />
              </>
            ) : null}
          </div>

          <div className="messaging-rest-api__copy">
            <ol className="messaging-rest-api__steps">
              {STEP_KEYS.map((key) => (
                <li key={key} className="messaging-rest-api__step">
                  <p className="messaging-rest-api__step-title">
                    {t(`steps.${key}.title`)}
                  </p>
                  <p className="messaging-rest-api__step-desc">
                    {t(`steps.${key}.desc`)}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
