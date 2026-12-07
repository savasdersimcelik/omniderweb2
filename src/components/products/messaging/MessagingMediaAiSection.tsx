"use client";

import { useRef, useSyncExternalStore, type ComponentType } from "react";
import {
  CheckIcon,
  FileTextIcon,
  ImageIcon,
  MicIcon,
  ScanSearchIcon,
  SparklesIcon,
  VideoIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import "./messaging-media-ai.css";

const MEDIA_KEYS = ["image", "audio", "document", "video"] as const;
const STEP_KEYS = ["receive", "analyze", "intent", "reply"] as const;

type MediaKey = (typeof MEDIA_KEYS)[number];

const MEDIA_ICONS: Record<
  MediaKey,
  ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }>
> = {
  image: ImageIcon,
  audio: MicIcon,
  document: FileTextIcon,
  video: VideoIcon,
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

export function MessagingMediaAiSection() {
  const t = useTranslations("MessagingProductPage.mediaAi");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const desktop = useMediaQuery("(min-width: 960px)");
  const showBeams = desktop && !reduced;

  const stageRef = useRef<HTMLDivElement>(null);
  const sendRef = useRef<HTMLDivElement>(null);
  const analyzeRef = useRef<HTMLDivElement>(null);
  const replyRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="media-ai"
      className="messaging-media-ai border-t border-line"
      aria-labelledby="messaging-media-ai-title"
    >
      <Container className="section">
        <header className="section-intro messaging-media-ai__header">
          <div>
            <p className="wa-section-label">
              <ScanSearchIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2
              id="messaging-media-ai-title"
              className="heading-section mt-3 text-balance"
            >
              {t("title")}
            </h2>
          </div>
          <div>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </div>
        </header>

        <div ref={stageRef} className="messaging-media-ai__story">
          <div
            ref={sendRef}
            className="messaging-media-ai__panel"
            data-step="send"
            aria-label={t("panels.sendTitle")}
          >
            <p className="messaging-media-ai__step-index">01</p>
            <h3 className="messaging-media-ai__panel-title">
              {t("panels.sendTitle")}
            </h3>
            <p className="messaging-media-ai__panel-desc">
              {t("panels.sendDesc")}
            </p>
            <ul className="messaging-media-ai__media-list">
              {MEDIA_KEYS.map((key) => {
                const Icon = MEDIA_ICONS[key];
                return (
                  <li key={key} className="messaging-media-ai__media-item">
                    <span className="messaging-media-ai__media-icon">
                      <Icon className="size-3.5" aria-hidden="true" />
                    </span>
                    <span className="messaging-media-ai__media-copy">
                      <span className="messaging-media-ai__media-name">
                        {t(`media.${key}.label`)}
                      </span>
                      <span className="messaging-media-ai__media-file">
                        {t(`media.${key}.example`)}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div
            ref={analyzeRef}
            className="messaging-media-ai__panel"
            data-step="analyze"
            aria-label={t("panels.analyzeTitle")}
          >
            <p className="messaging-media-ai__step-index">02</p>
            <h3 className="messaging-media-ai__panel-title">
              {t("panels.analyzeTitle")}
            </h3>
            <p className="messaging-media-ai__panel-desc">
              {t("panels.analyzeDesc")}
            </p>
            <ol className="messaging-media-ai__steps">
              {STEP_KEYS.map((key) => (
                <li key={key} className="messaging-media-ai__step">
                  <span className="messaging-media-ai__step-mark">
                    <CheckIcon className="size-3" aria-hidden="true" />
                  </span>
                  <span className="messaging-media-ai__step-copy">
                    <span className="messaging-media-ai__step-title">
                      {t(`steps.${key}.title`)}
                    </span>
                    <span className="messaging-media-ai__step-summary">
                      {t(`steps.${key}.summary`)}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div
            ref={replyRef}
            className="messaging-media-ai__panel"
            data-step="reply"
            aria-label={t("panels.replyTitle")}
          >
            <p className="messaging-media-ai__step-index">03</p>
            <h3 className="messaging-media-ai__panel-title">
              {t("panels.replyTitle")}
            </h3>
            <p className="messaging-media-ai__panel-desc">
              {t("panels.replyDesc")}
            </p>

            <div className="messaging-media-ai__example">
              <div className="messaging-media-ai__bubble messaging-media-ai__bubble--in">
                <span className="messaging-media-ai__role">
                  {t("customerRole")}
                </span>
                <div className="messaging-media-ai__attachment">
                  <span className="messaging-media-ai__attachment-icon">
                    <ImageIcon className="size-3.5" aria-hidden="true" />
                  </span>
                  <span className="messaging-media-ai__attachment-meta">
                    <span className="messaging-media-ai__attachment-name">
                      {t("example.fileName")}
                    </span>
                    <span className="messaging-media-ai__attachment-size">
                      {t("example.fileMeta")}
                    </span>
                  </span>
                </div>
                <p className="m-0">{t("example.message")}</p>
              </div>

              <div className="messaging-media-ai__bubble messaging-media-ai__bubble--out">
                <span className="messaging-media-ai__role">
                  <SparklesIcon className="size-3" aria-hidden="true" />
                  {t("aiRole")}
                </span>
                <p className="m-0">{t("example.reply")}</p>
              </div>
            </div>
          </div>

          {showBeams ? (
            <>
              <AnimatedBeam
                containerRef={stageRef}
                fromRef={sendRef}
                toRef={analyzeRef}
                curvature={0}
                delay={0.2}
                duration={4.5}
                pathColor="color-mix(in srgb, var(--mma-primary) 22%, #cbd5e1)"
                gradientStartColor="var(--mma-primary)"
                gradientStopColor="var(--mma-deep)"
              />
              <AnimatedBeam
                containerRef={stageRef}
                fromRef={analyzeRef}
                toRef={replyRef}
                curvature={0}
                delay={0.9}
                duration={4.5}
                pathColor="color-mix(in srgb, var(--mma-primary) 22%, #cbd5e1)"
                gradientStartColor="var(--mma-deep)"
                gradientStopColor="var(--mma-primary)"
              />
            </>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
