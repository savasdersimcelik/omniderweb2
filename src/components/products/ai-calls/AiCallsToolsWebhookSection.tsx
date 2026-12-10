"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { PackageSearchIcon, SearchIcon, ShoppingBagIcon, WebhookIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./ai-calls-sections.css";

const TOOLS = ["orders", "products", "details"] as const;
type ToolId = (typeof TOOLS)[number];
type Phase = "idle" | "loading" | "ok" | "error";

const ICONS = {
  orders: ShoppingBagIcon,
  products: SearchIcon,
  details: PackageSearchIcon,
} as const;

export function AiCallsToolsWebhookSection() {
  const t = useTranslations("AiCallsProductPage.tools");
  const [tool, setTool] = useState<ToolId>("orders");
  const [values, setValues] = useState<Record<ToolId, string>>({
    orders: t("catalog.orders.sample"),
    products: t("catalog.products.sample"),
    details: t("catalog.details.sample"),
  });
  const [phase, setPhase] = useState<Phase>("idle");
  const value = values[tool];

  useEffect(() => {
    if (phase !== "loading") return;
    const timer = window.setTimeout(() => setPhase("ok"), 700);
    return () => window.clearTimeout(timer);
  }, [phase]);

  function select(next: ToolId) {
    if (next === tool) return;
    setTool(next);
    setPhase("idle");
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const nextKey = event.key === "ArrowDown" || event.key === "ArrowRight";
    const prevKey = event.key === "ArrowUp" || event.key === "ArrowLeft";
    if (!nextKey && !prevKey && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const last = TOOLS.length - 1;
    const next =
      event.key === "Home" ? 0 : event.key === "End" ? last : nextKey ? (index + 1) % TOOLS.length : (index + last) % TOOLS.length;
    select(TOOLS[next]);
    document.getElementById(`ai-calls-tool-${TOOLS[next]}`)?.focus();
  }

  function run() {
    if (!value.trim()) {
      setPhase("error");
      return;
    }
    setPhase("loading");
  }

  return (
    <section id="ai-calls-tools" className="ac-section ac-section--tools border-t border-line" aria-labelledby="ai-calls-tools-title">
      <Container className="section">
        <div className="ac-split ac-split--widget-lead">
          <div className="ac-widget ac-stage" id="ai-calls-tool-stage" role="tabpanel" aria-labelledby={`ai-calls-tool-${tool}`}>
            <p className="ac-kicker">{t(`catalog.${tool}.id`)}</p>
            <label className="ac-field">
              <span>{t(`catalog.${tool}.field`)}</span>
              <input
                className="ac-input"
                value={value}
                autoComplete="off"
                aria-invalid={phase === "error"}
                onChange={(event) => {
                  const next = event.target.value;
                  setValues((current) => ({ ...current, [tool]: next }));
                  if (phase === "error") setPhase("idle");
                }}
              />
            </label>

            <button type="button" className="ac-text-btn" onClick={run} disabled={phase === "loading"}>
              {phase === "loading" ? t("running") : t("run")}
            </button>

            {phase === "error" ? (
              <p className="ac-alert" role="alert">
                {t("empty")}
              </p>
            ) : null}

            {phase === "loading" ? (
              <p className="ac-note" role="status">
                <strong>{t("toolName")}</strong>
                <span>{t("loading")}</span>
              </p>
            ) : null}

            {phase === "ok" ? (
              <div className="ac-field" aria-live="polite">
                <p className="ac-note">
                  <strong>{t("ok")}</strong>
                  <span>{t(`catalog.${tool}.result`)}</span>
                </p>
                <p className="ac-row">
                  <span className="ac-badge is-booked">{t("ok")}</span>
                  <span className="ac-badge is-transfer">{t("event")}</span>
                </p>
              </div>
            ) : null}

            {phase === "idle" ? (
              <p className="ac-note">
                <strong>{t("idleTitle")}</strong>
                <span>{t(`catalog.${tool}.hint`)}</span>
              </p>
            ) : null}

            <p className="ac-kicker">{t("webhookNote")}</p>
          </div>

          <div className="ac-copy">
            <header className="section-intro">
              <p className="wa-section-label">
                <WebhookIcon aria-hidden="true" />
                {t("eyebrow")}
              </p>
              <h2 id="ai-calls-tools-title" className="heading-section">
                {t("title")}
              </h2>
              <p className="text-body text-pretty">{t("subtitle")}</p>
            </header>

            <div className="ac-tools" role="tablist" aria-orientation="vertical" aria-label={t("listLabel")}>
              {TOOLS.map((id, index) => {
                const selected = id === tool;
                const Icon = ICONS[id];
                return (
                  <button
                    key={id}
                    id={`ai-calls-tool-${id}`}
                    type="button"
                    role="tab"
                    className={cn(selected && "is-on")}
                    aria-selected={selected}
                    aria-controls="ai-calls-tool-stage"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => select(id)}
                    onKeyDown={(event) => onTabKey(event, index)}
                  >
                    <Icon aria-hidden="true" />
                    <span>
                      <strong>{t(`catalog.${id}.title`)}</strong>
                      <small>{t(`catalog.${id}.id`)}</small>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
