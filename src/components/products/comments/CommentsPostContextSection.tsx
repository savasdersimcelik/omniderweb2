"use client";

import { useState } from "react";
import { ImagesIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./comments-section.css";
import "./comments-context.css";

const POSTS = ["reels", "ad", "place"] as const;
type PostId = (typeof POSTS)[number];

export function CommentsPostContextSection() {
  const t = useTranslations("CommentsProductPage.context");
  const [post, setPost] = useState<PostId>("reels");
  const [rules, setRules] = useState<Record<PostId, boolean>>({
    reels: true,
    ad: false,
    place: true,
  });
  const [notice, setNotice] = useState("");

  return (
    <section
      id="comments-context"
      className="cm-section border-t border-line"
      aria-labelledby="comments-context-title"
    >
      <Container className="section">
        <header className="section-intro cm-section__header">
          <div>
            <p className="wa-section-label">
              <ImagesIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="comments-context-title" className="heading-section mt-3">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="cm-board cm-context">
          <div className="cm-context__tabs" role="tablist" aria-label={t("tabsLabel")}>
            {POSTS.map((id) => {
              const selected = post === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`comments-post-${id}`}
                  aria-selected={selected}
                  aria-controls="comments-post-panel"
                  className={cn("cm-context__tab", selected && "is-on")}
                  onClick={() => {
                    setPost(id);
                    setNotice("");
                  }}
                >
                  <strong>{t(`posts.${id}.label`)}</strong>
                  <span>{t(`posts.${id}.hint`)}</span>
                </button>
              );
            })}
          </div>

          <div
            id="comments-post-panel"
            role="tabpanel"
            aria-labelledby={`comments-post-${post}`}
            className="cm-context__preview"
          >
            <div className="cm-context__shot">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/80">
                {t(`posts.${post}.label`)}
              </p>
              <h3 className="mt-1 text-sm font-semibold">{t(`posts.${post}.title`)}</h3>
            </div>
            <p className="text-sm leading-6">{t(`posts.${post}.body`)}</p>
            <button
              type="button"
              className="cm-context__rule"
              aria-pressed={rules[post]}
              onClick={() => setRules((current) => ({ ...current, [post]: !current[post] }))}
            >
              <span>
                <strong>{t("ruleLabel")}</strong>
                <span>{rules[post] ? t(`posts.${post}.rule`) : t("ruleOff")}</span>
              </span>
              <span className={cn("cm-badge", rules[post] ? "is-auto" : "is-hidden")}>
                {rules[post] ? t("ruleOn") : t("ruleOffShort")}
              </span>
            </button>
            <div className="cm-context__links">
              <button type="button" onClick={() => setNotice(t("openedStudio"))}>
                {t("studio")}
              </button>
              <button type="button" onClick={() => setNotice(t("openedPost"))}>
                {t("openPost")}
              </button>
            </div>
            <p className="sr-only" aria-live="polite">{notice}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
