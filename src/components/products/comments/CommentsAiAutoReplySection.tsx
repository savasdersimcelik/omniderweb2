"use client";

import { useState } from "react";
import { SparklesIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./comments-section.css";
import "./comments-ai.css";

type Mode = "ai" | "static";
type Model = "tenant" | "system";

export function CommentsAiAutoReplySection() {
  const t = useTranslations("CommentsProductPage.ai");
  const [mode, setMode] = useState<Mode>("ai");
  const [model, setModel] = useState<Model>("tenant");
  const [analyze, setAnalyze] = useState(true);
  const [topLevel, setTopLevel] = useState(true);
  const [depth, setDepth] = useState(1);
  const [template, setTemplate] = useState(t("templateDefault"));

  const reply = mode === "static"
    ? template
    : analyze
      ? t("preview.visualReply")
      : t("preview.textReply");

  return (
    <section
      id="comments-ai"
      className="cm-section border-t border-line"
      aria-labelledby="comments-ai-title"
    >
      <Container className="section">
        <header className="cm-section__header">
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

        <div className="cm-board cm-ai">
          <div className="cm-ai__panel" aria-label={t("settingsLabel")}>
            <div className="cm-ai__field">
              <span>{t("modeLabel")}</span>
              <div className="cm-ai__modes" role="radiogroup" aria-label={t("modeLabel")}>
                {(["ai", "static"] as const).map((id) => (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={mode === id}
                    className={cn("cm-ai__mode", mode === id && "is-on")}
                    onClick={() => setMode(id)}
                  >
                    {t(id === "ai" ? "modeAi" : "modeStatic")}
                  </button>
                ))}
              </div>
            </div>

            {mode === "ai" ? (
              <>
                <div className="cm-ai__field">
                  <span>{t("modelLabel")}</span>
                  <div className="cm-ai__models" role="radiogroup" aria-label={t("modelLabel")}>
                    {(["tenant", "system"] as const).map((id) => (
                      <button
                        key={id}
                        type="button"
                        role="radio"
                        aria-checked={model === id}
                        className={cn("cm-ai__model", model === id && "is-on")}
                        onClick={() => setModel(id)}
                      >
                        {t(id === "tenant" ? "modelTenant" : "modelSystem")}
                      </button>
                    ))}
                  </div>
                </div>
                <Switch
                  checked={analyze}
                  label={t("analyzeLabel")}
                  hint={t("analyzeHint")}
                  onChange={setAnalyze}
                />
              </>
            ) : (
              <label className="cm-ai__field">
                <span>{t("templateLabel")}</span>
                <textarea
                  rows={4}
                  value={template}
                  onChange={(event) => setTemplate(event.target.value)}
                />
              </label>
            )}

            <Switch
              checked={topLevel}
              label={t("topLabel")}
              hint={t("topHint")}
              onChange={setTopLevel}
            />
            <label className="cm-ai__field">
              <span>{t("depthLabel")}</span>
              <span className="cm-ai__depth">
                <input
                  type="range"
                  min={0}
                  max={5}
                  step={1}
                  value={depth}
                  aria-valuemin={0}
                  aria-valuemax={5}
                  aria-valuenow={depth}
                  onChange={(event) => setDepth(Number(event.target.value))}
                />
                <strong className="tabular-nums">{t("depthValue", { value: depth })}</strong>
              </span>
            </label>
          </div>

          <div className="cm-ai__preview" aria-live="polite" aria-label={t("previewLabel")}>
            {mode === "ai" && analyze ? (
              <div className="cm-ai__shot">
                <strong>{t("preview.scan")}</strong>
              </div>
            ) : null}
            <article className="cm-ai__comment">
              <p className="text-xs font-semibold">{t("preview.author")}</p>
              <p className="mt-1 text-sm leading-6">{t("preview.comment")}</p>
            </article>
            <article className="cm-ai__reply">
              <p className="flex flex-wrap items-center gap-2">
                <span className="cm-badge is-auto">
                  {mode === "ai" ? t("preview.badge") : t("preview.staticBadge")}
                </span>
                {mode === "ai" ? (
                  <span className="text-xs text-ink-subtle">
                    {model === "tenant" ? t("modelTenant") : t("modelSystem")}
                  </span>
                ) : null}
              </p>
              <p className="mt-2 text-sm leading-6">{reply}</p>
              <p className="mt-2 text-xs text-ink-subtle">
                {topLevel ? t("topLabel") : t("depthLabel")}
                {" · "}
                {t("depthValue", { value: depth })}
              </p>
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Switch({
  checked,
  label,
  hint,
  onChange,
}: {
  checked: boolean;
  label: string;
  hint: string;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="cm-ai__switch">
      <p>
        <strong>{label}</strong>
        <span className="mt-0.5 block">{hint}</span>
      </p>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
      />
    </div>
  );
}
