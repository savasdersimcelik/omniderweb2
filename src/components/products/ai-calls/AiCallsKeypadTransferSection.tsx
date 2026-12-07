"use client";

import { useState } from "react";
import { PhoneForwardedIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./ai-calls-sections.css";

const KEYS = ["1", "2", "other"] as const;
type KeyId = (typeof KEYS)[number];

export function AiCallsKeypadTransferSection() {
  const t = useTranslations("AiCallsProductPage.keypad");
  const [key, setKey] = useState<KeyId>("other");
  const [missed, setMissed] = useState(false);
  const transferring = key !== "other" && !missed;

  function choose(next: KeyId) {
    setKey(next);
    setMissed(false);
  }

  return (
    <section id="ai-calls-keypad" className="ac-section border-t border-line" aria-labelledby="ai-calls-keypad-title">
      <Container className="section">
        <div className="ac-split">
          <header className="section-intro ac-copy">
            <p className="wa-section-label">
              <PhoneForwardedIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="ai-calls-keypad-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="ac-widget ac-board">
            <div className="ac-keys" role="radiogroup" aria-label={t("padLabel")}>
              {KEYS.map((id) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  className={cn("ac-key", key === id && "is-on")}
                  aria-checked={key === id}
                  onClick={() => choose(id)}
                >
                  <strong>{id === "other" ? t("otherDigit") : id}</strong>
                  <span>{t(`keys.${id}`)}</span>
                </button>
              ))}
            </div>

            <p className="ac-note" aria-live="polite">
              <strong>{transferring ? t("ringTitle") : missed ? t("fallbackTitle") : t("assistantTitle")}</strong>
              <span>
                {transferring
                  ? t("ringBody", { seconds: 20, target: t(`keys.${key}`) })
                  : missed
                    ? t("fallbackBody")
                    : t("assistantBody")}
              </span>
            </p>

            {transferring ? (
              <button type="button" className="ac-text-btn" onClick={() => setMissed(true)}>
                {t("noAnswer")}
              </button>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
