"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  CheckIcon,
  MousePointerClickIcon,
  PauseIcon,
  PlayIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { cn } from "@/lib/utils";
import "./messaging-ads.css";

const STEP_IDS = ["click", "arrive", "resolve"] as const;

const AUTO_MS = 4200;
const TICK_MS = 50;

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

export function MessagingAdsSection() {
  const t = useTranslations("MessagingProductPage.ads");
  const reduced = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const autoplay = !reduced && !paused && !hovered;

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + 100 / (AUTO_MS / TICK_MS);
        if (next >= 100) {
          setStep((current) => (current + 1) % STEP_IDS.length);
          return 0;
        }
        return next;
      });
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [autoplay]);

  useEffect(() => {
    if (reduced) setProgress(100);
  }, [reduced, step]);

  const selectStep = (index: number) => {
    setStep(index);
    setProgress(reduced ? 100 : 0);
  };

  return (
    <section
      id="ads"
      className="messaging-ads border-t border-line"
      aria-labelledby="messaging-ads-title"
    >
      <Container className="section">
        <header className="messaging-ads__header">
          <div>
            <p className="wa-section-label">
              <MousePointerClickIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2
              id="messaging-ads-title"
              className="heading-section mt-3 text-balance"
            >
              {t("title")}
            </h2>
          </div>
          <div>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </div>
        </header>

        <div className="messaging-ads__layout">
          <div>
            <div
              className="messaging-ads__steps"
              role="list"
              aria-label={t("stepsLabel")}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              onFocusCapture={() => setHovered(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                  setHovered(false);
                }
              }}
            >
              {STEP_IDS.map((id, index) => {
                const active = index === step;
                const done = index < step;
                return (
                  <button
                    key={id}
                    type="button"
                    role="listitem"
                    className={cn("messaging-ads__step", done && "is-done")}
                    aria-current={active ? "step" : undefined}
                    onClick={() => selectStep(index)}
                  >
                    <span className="messaging-ads__index" aria-hidden>
                      {done || active ? (
                        <CheckIcon className="size-3.5" />
                      ) : (
                        index + 1
                      )}
                    </span>
                    <span className="messaging-ads__step-copy">
                      <span className="messaging-ads__step-title">
                        {t(`steps.${id}.title`)}
                      </span>
                      <span className="messaging-ads__step-body">
                        {t(`steps.${id}.body`)}
                      </span>
                      {active && !reduced ? (
                        <span
                          className="messaging-ads__progress"
                          aria-hidden
                        >
                          <span
                            style={
                              {
                                "--ma-progress": `${progress}%`,
                              } as CSSProperties
                            }
                          />
                        </span>
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>

            {!reduced ? (
              <div className="messaging-ads__toolbar">
                <button
                  type="button"
                  className="messaging-ads__pause"
                  aria-pressed={paused}
                  onClick={() => setPaused((value) => !value)}
                >
                  {paused ? (
                    <PlayIcon className="size-3.5" aria-hidden />
                  ) : (
                    <PauseIcon className="size-3.5" aria-hidden />
                  )}
                  {paused ? t("resume") : t("pause")}
                </button>
              </div>
            ) : null}
          </div>

          <div className="messaging-ads__stage" aria-live="polite">
            <AdsPanel active={STEP_IDS[step] === "click"}>
              <BeamDiagram
                inboxLabel={t("visual.hub")}
                inboxMeta={t("visual.hubMeta")}
                nodes={[
                  {
                    id: "instagram",
                    label: t("visual.platforms.instagram"),
                    meta: t("visual.sponsored"),
                  },
                  {
                    id: "messenger",
                    label: t("visual.platforms.messenger"),
                    meta: t("visual.sponsored"),
                  },
                  {
                    id: "whatsapp-business",
                    label: t("visual.platforms.whatsapp"),
                    meta: t("visual.sponsored"),
                  },
                ]}
              />
            </AdsPanel>

            <AdsPanel active={STEP_IDS[step] === "arrive"}>
              <div className="messaging-ads__inbox">
                <div className="messaging-ads__inbox-bar">
                  <span>{t("visual.inboxTitle")}</span>
                  <span className="messaging-ads__ad-id">
                    ad_id: {t("visual.adId")}
                  </span>
                </div>
                <div className="messaging-ads__referral">
                  <span className="messaging-ads__chip">
                    {t("visual.referralBadge")}
                  </span>
                  <div>
                    <p className="messaging-ads__campaign">
                      {t("visual.campaign")}
                    </p>
                    <p className="messaging-ads__source">{t("visual.source")}</p>
                  </div>
                </div>
                <div className="messaging-ads__thread">
                  <div className="messaging-ads__bubble messaging-ads__bubble--in">
                    {t("visual.bubble")}
                  </div>
                </div>
              </div>
            </AdsPanel>

            <AdsPanel active={STEP_IDS[step] === "resolve"}>
              <div className="messaging-ads__attr">
                <div className="messaging-ads__inbox">
                  <div className="messaging-ads__inbox-bar">
                    <span>{t("visual.threadTitle")}</span>
                    <span className="messaging-ads__chip">
                      {t("visual.referralBadge")}
                    </span>
                  </div>
                  <div className="messaging-ads__thread messaging-ads__thread--solo">
                    <div className="messaging-ads__bubble messaging-ads__bubble--in">
                      {t("visual.bubble")}
                    </div>
                    <div className="messaging-ads__bubble messaging-ads__bubble--out">
                      <span className="messaging-ads__role">
                        {t("visual.replyRole")}
                      </span>
                      {t("visual.reply")}
                    </div>
                  </div>
                </div>
                <div className="messaging-ads__metric-row">
                  <div className="messaging-ads__metric">
                    <strong>{t("visual.metrics.leadsValue")}</strong>
                    <span>{t("visual.metrics.leadsLabel")}</span>
                  </div>
                  <div className="messaging-ads__metric">
                    <strong>{t("visual.metrics.replyValue")}</strong>
                    <span>{t("visual.metrics.replyLabel")}</span>
                  </div>
                  <div className="messaging-ads__metric">
                    <strong>{t("visual.metrics.attribValue")}</strong>
                    <span>{t("visual.metrics.attribLabel")}</span>
                  </div>
                </div>
              </div>
            </AdsPanel>
          </div>
        </div>
      </Container>
    </section>
  );
}

function AdsPanel({
  active,
  children,
}: {
  active: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className="messaging-ads__panel"
      data-active={active ? "true" : "false"}
      aria-hidden={!active}
    >
      {children}
    </div>
  );
}

function BeamDiagram({
  inboxLabel,
  inboxMeta,
  nodes,
}: {
  inboxLabel: string;
  inboxMeta: string;
  nodes: Array<{ id: string; label: string; meta: string }>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const firstRef = useRef<HTMLDivElement>(null);
  const secondRef = useRef<HTMLDivElement>(null);
  const thirdRef = useRef<HTMLDivElement>(null);
  const fromRefs = [firstRef, secondRef, thirdRef];

  return (
    <div ref={containerRef} className="messaging-ads__beam">
      <div className="messaging-ads__beam-col">
        {nodes.map((node, index) => (
          <div
            key={node.id}
            ref={fromRefs[index]}
            className="messaging-ads__node"
          >
            <PlatformIcon name={node.id} size={18} frameClassName="h-7 w-7" />
            <span className="min-w-0">
              <span className="messaging-ads__node-label block truncate">
                {node.label}
              </span>
              <span className="messaging-ads__node-meta block truncate">
                {node.meta}
              </span>
            </span>
          </div>
        ))}
      </div>

      <div ref={hubRef} className="messaging-ads__node messaging-ads__node--hub">
        <span className="messaging-ads__node-label">{inboxLabel}</span>
        <span className="messaging-ads__node-meta">{inboxMeta}</span>
      </div>

      {nodes.map((node, index) => {
        const fromRef = fromRefs[index];
        if (!fromRef) return null;
        return (
          <AnimatedBeam
            key={`beam-${node.id}`}
            containerRef={containerRef}
            fromRef={fromRef}
            toRef={hubRef}
            curvature={index === 1 ? 0 : index === 0 ? 40 : -40}
            delay={index * 0.35}
            duration={4.5}
            pathColor="color-mix(in srgb, var(--ma-primary) 28%, #cbd5e1)"
            gradientStartColor="var(--ma-primary)"
            gradientStopColor="var(--ma-deep)"
          />
        );
      })}
    </div>
  );
}
