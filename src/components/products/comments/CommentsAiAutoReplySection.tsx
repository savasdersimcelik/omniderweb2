"use client";

import { useEffect, useRef, useState } from "react";
import { SparklesIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { BorderBeam } from "@/components/ui/border-beam";
import { cn } from "@/lib/utils";

import "./comments-section.css";
import "./comments-ai.css";

export function CommentsAiAutoReplySection() {
  const t = useTranslations("CommentsProductPage.ai");
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const playing = onScreen && !paused;

  return (
    <section
      id="comments-ai"
      className="cm-section border-t border-line"
      aria-labelledby="comments-ai-title"
    >
      <Container className="section">
        <header className="section-intro cm-section__header">
          <div>
            <p className="wa-section-label">
              <SparklesIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="comments-ai-title" className="heading-section mt-3">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div
          ref={stageRef}
          className={cn("cm-board cm-ai", paused && "is-paused", !onScreen && "is-off")}
        >
          <ol className="cm-ai__steps">
            <li>
              <strong>{t("stages.comment")}</strong>
              <span>{t("steps.comment")}</span>
            </li>
            <li>
              <strong>{t("stages.vision")}</strong>
              <span>{t("steps.vision")}</span>
            </li>
            <li>
              <strong>{t("stages.reply")}</strong>
              <span>{t("steps.reply")}</span>
            </li>
          </ol>

          <div className="cm-ai__stage" aria-label={t("previewLabel")}>
            {playing ? (
              <BorderBeam
                className="motion-reduce:hidden"
                size={92}
                duration={8}
                colorFrom="#6366f1"
                colorTo="#4f46e5"
              />
            ) : null}
            <div className="cm-ai__shot" aria-hidden="true">
              <span className="cm-ai__garment" />
              <span className="cm-ai__scanline" />
              <strong>{t("preview.scan")}</strong>
            </div>
            <article className="cm-ai__comment">
              <p className="text-xs font-semibold">{t("preview.author")}</p>
              <p className="text-sm leading-6">{t("preview.comment")}</p>
            </article>
            <article className="cm-ai__reply">
              <p className="cm-ai__reply-meta">
                <span className="cm-badge is-auto">{t("preview.badge")}</span>
                <span className="text-xs text-ink-subtle">{t("modelTenant")}</span>
              </p>
              <p className="text-sm leading-6">{t("preview.visualReply")}</p>
            </article>
            <button
              type="button"
              className="cm-ai__pause"
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? t("play") : t("pause")}
            </button>
          </div>

          <ul className="cm-ai__facts">
            <li>
              <strong>{t("modeLabel")}</strong>
              <span>{t("modeAi")} · {t("modeStatic")}</span>
            </li>
            <li>
              <strong>{t("modelLabel")}</strong>
              <span>{t("modelTenant")} · {t("modelSystem")}</span>
            </li>
            <li>
              <strong>{t("depthLabel")}</strong>
              <span>{t("topLabel")} · {t("depthValue", { value: 1 })}</span>
            </li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
