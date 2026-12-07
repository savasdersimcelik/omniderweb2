"use client";

import { useEffect, useState } from "react";
import { WebhookIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";

import "./ai-calls-sections.css";

type Phase = "idle" | "loading" | "ok" | "error";

export function AiCallsToolsWebhookSection() {
  const t = useTranslations("AiCallsProductPage.tools");
  const [orderId, setOrderId] = useState("4821");
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    if (phase !== "loading") return;
    const timer = window.setTimeout(() => setPhase("ok"), 700);
    return () => window.clearTimeout(timer);
  }, [phase]);

  function run() {
    if (!orderId.trim()) {
      setPhase("error");
      return;
    }
    setPhase("loading");
  }

  return (
    <section id="ai-calls-tools" className="ac-section border-t border-line" aria-labelledby="ai-calls-tools-title">
      <Container className="section">
        <div className="ac-split ac-split--widget-lead">
          <header className="section-intro ac-copy">
            <p className="wa-section-label">
              <WebhookIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="ai-calls-tools-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="ac-widget ac-board">
            <label className="ac-field">
              <span>{t("orderLabel")}</span>
              <input
                className="ac-input"
                value={orderId}
                inputMode="numeric"
                autoComplete="off"
                aria-invalid={phase === "error"}
                onChange={(event) => {
                  setOrderId(event.target.value);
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
                <pre className="ac-payload">
                  {t("payload", { orderId: orderId.trim() })}
                </pre>
                <p className="ac-row">
                  <span className="ac-badge is-booked">{t("ok")}</span>
                  <span className="ac-badge is-transfer">{t("event")}</span>
                </p>
              </div>
            ) : null}

            {phase === "idle" ? (
              <p className="ac-note">
                <strong>{t("idleTitle")}</strong>
                <span>{t("idleBody")}</span>
              </p>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
