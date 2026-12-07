"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentType,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import {
  DatabaseBackupIcon,
  MessagesSquareIcon,
  UserPlusIcon,
  UsersIcon,
} from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { cn } from "@/lib/utils";
import "./messaging-crm-export.css";

const PLATFORM_KEYS = [
  "whatsapp",
  "instagram",
  "messenger",
  "telegram",
] as const;

const DEST_KEYS = [
  "hubspot",
  "sheets",
  "salesforce",
  "webhook",
] as const;

const CAP_KEYS = ["conversations", "contacts", "leads"] as const;

type PlatformKey = (typeof PLATFORM_KEYS)[number];
type DestKey = (typeof DEST_KEYS)[number];
type CapKey = (typeof CAP_KEYS)[number];

const PLATFORM_ICON: Record<PlatformKey, string> = {
  whatsapp: "whatsapp",
  instagram: "instagram",
  messenger: "messenger",
  telegram: "telegram",
};

const PLATFORM_ACCENT: Record<PlatformKey, string> = {
  whatsapp: "#25D366",
  instagram: "#E4405F",
  messenger: "#0084FF",
  telegram: "#26A5E4",
};

const DEST_ACCENT: Record<DestKey, string> = {
  hubspot: "#FF7A59",
  sheets: "#0F9D58",
  salesforce: "#00A1E0",
  webhook: "#4f46e5",
};

const DEST_MARK: Record<DestKey, string> = {
  hubspot: "HS",
  sheets: "Sheets",
  salesforce: "SF",
  webhook: "API",
};

const CAP_ICONS: Record<
  CapKey,
  ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }>
> = {
  conversations: MessagesSquareIcon,
  contacts: UsersIcon,
  leads: UserPlusIcon,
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
        "messaging-crm-export__card",
        active && "messaging-crm-export__card--active",
        className,
      )}
      style={
        accent ? ({ "--mce-accent": accent } as CSSProperties) : undefined
      }
    >
      {children}
      <span className="messaging-crm-export__card-label">{label}</span>
    </div>
  );
}

function DestGlyph({ id }: { id: DestKey }) {
  return (
    <span
      className="messaging-crm-export__mark"
      style={{ background: DEST_ACCENT[id] }}
      aria-hidden="true"
    >
      {DEST_MARK[id]}
    </span>
  );
}

export function MessagingCrmExportSection() {
  const t = useTranslations("MessagingProductPage.crmExport");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const desktop = useMediaQuery("(min-width: 720px)");
  const showBeams = desktop && !reduced;

  const stageRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);

  const waRef = useRef<HTMLDivElement>(null);
  const igRef = useRef<HTMLDivElement>(null);
  const msRef = useRef<HTMLDivElement>(null);
  const tgRef = useRef<HTMLDivElement>(null);

  const hubspotRef = useRef<HTMLDivElement>(null);
  const sheetsRef = useRef<HTMLDivElement>(null);
  const salesforceRef = useRef<HTMLDivElement>(null);
  const webhookRef = useRef<HTMLDivElement>(null);

  const platformRefMap = {
    whatsapp: waRef,
    instagram: igRef,
    messenger: msRef,
    telegram: tgRef,
  } as const satisfies Record<PlatformKey, RefObject<HTMLDivElement | null>>;

  const destRefMap = {
    hubspot: hubspotRef,
    sheets: sheetsRef,
    salesforce: salesforceRef,
    webhook: webhookRef,
  } as const satisfies Record<DestKey, RefObject<HTMLDivElement | null>>;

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
      setStep((prev) => (prev + 1) % PLATFORM_KEYS.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [reduced, inView]);

  const activePlatform = PLATFORM_KEYS[step];
  const activeDest = DEST_KEYS[step % DEST_KEYS.length];
  const activePlatformRef = platformRefMap[activePlatform];
  const activeDestRef = destRefMap[activeDest];

  return (
    <section
      id="crm-export"
      className="messaging-crm-export border-t border-line"
      aria-labelledby="messaging-crm-export-title"
    >
      <Container className="section">
        <header className="section-intro messaging-crm-export__header">
          <div>
            <p className="wa-section-label">
              <DatabaseBackupIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2
              id="messaging-crm-export-title"
              className="heading-section mt-3 text-balance"
            >
              {t("title")}
            </h2>
          </div>
          <div>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </div>
        </header>

        <div className="messaging-crm-export__stage">
          <div
            ref={stageRef}
            className="messaging-crm-export__flow"
            aria-label={t("hubLabel")}
          >
            <div className="messaging-crm-export__col messaging-crm-export__col--sources">
              <p className="messaging-crm-export__col-label">
                {t("sourcesLabel")}
              </p>
              {PLATFORM_KEYS.map((key) => (
                <FlowCard
                  key={key}
                  label={t(`platforms.${key}`)}
                  accent={PLATFORM_ACCENT[key]}
                  active={!reduced && activePlatform === key}
                  cardRef={platformRefMap[key]}
                >
                  <PlatformIcon
                    name={PLATFORM_ICON[key]}
                    size={22}
                    frameClassName="h-8 w-8"
                  />
                </FlowCard>
              ))}
            </div>

            <div className="messaging-crm-export__col messaging-crm-export__col--hub">
              <FlowCard
                className="messaging-crm-export__card--hub"
                label={t("hubLabel")}
                cardRef={hubRef}
              >
                <Image
                  src="/icons/icon-192.png"
                  alt=""
                  width={40}
                  height={40}
                  className="messaging-crm-export__hub-mark"
                />
              </FlowCard>
            </div>

            <div className="messaging-crm-export__col messaging-crm-export__col--dests">
              <p className="messaging-crm-export__col-label">
                {t("destsLabel")}
              </p>
              {DEST_KEYS.map((key) => (
                <FlowCard
                  key={key}
                  label={t(`destinations.${key}`)}
                  accent={DEST_ACCENT[key]}
                  active={!reduced && activeDest === key}
                  cardRef={destRefMap[key]}
                >
                  <DestGlyph id={key} />
                </FlowCard>
              ))}
            </div>

            <p
              className="messaging-crm-export__status"
              data-active={!reduced && inView ? "true" : "false"}
              aria-live="polite"
            >
              {reduced || !inView
                ? t("syncIdle")
                : t("syncFlow", {
                    from: t(`platforms.${activePlatform}`),
                    to: t(`destinations.${activeDest}`),
                  })}
            </p>

            {showBeams && inView ? (
              <>
                <AnimatedBeam
                  key={`in-${activePlatform}`}
                  containerRef={stageRef}
                  fromRef={activePlatformRef}
                  toRef={hubRef}
                  curvature={28}
                  delay={0.1}
                  duration={3.4}
                  pathColor="color-mix(in srgb, var(--mce-primary) 20%, #cbd5e1)"
                  gradientStartColor={PLATFORM_ACCENT[activePlatform]}
                  gradientStopColor="var(--mce-primary)"
                />
                <AnimatedBeam
                  key={`out-${activeDest}`}
                  containerRef={stageRef}
                  fromRef={hubRef}
                  toRef={activeDestRef}
                  curvature={-28}
                  delay={0.45}
                  duration={3.4}
                  pathColor="color-mix(in srgb, var(--mce-primary) 20%, #cbd5e1)"
                  gradientStartColor="var(--mce-primary)"
                  gradientStopColor={DEST_ACCENT[activeDest]}
                />
              </>
            ) : null}
          </div>

          <div className="messaging-crm-export__copy">
            <ul className="messaging-crm-export__caps">
              {CAP_KEYS.map((key) => {
                const Icon = CAP_ICONS[key];
                return (
                  <li key={key} className="messaging-crm-export__cap">
                    <span className="messaging-crm-export__cap-icon">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="messaging-crm-export__cap-title">
                        {t(`capabilities.${key}.title`)}
                      </p>
                      <p className="messaging-crm-export__cap-desc">
                        {t(`capabilities.${key}.desc`)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
