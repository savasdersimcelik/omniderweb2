"use client";

import { useState } from "react";
import { BotIcon, Building2Icon, PhoneForwardedIcon, PhoneIncomingIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./ai-calls-sections.css";

const KEYS = ["1", "2", "other"] as const;
type KeyId = (typeof KEYS)[number];

const PAD: ReadonlyArray<{ id: string; live?: KeyId; mark: string }> = [
  { id: "1", live: "1", mark: "1" },
  { id: "2", live: "2", mark: "2" },
  { id: "3", mark: "3" },
  { id: "4", mark: "4" },
  { id: "5", mark: "5" },
  { id: "6", mark: "6" },
  { id: "7", mark: "7" },
  { id: "8", mark: "8" },
  { id: "9", mark: "9" },
  { id: "other", live: "other", mark: "∗" },
  { id: "0", mark: "0" },
  { id: "hash", mark: "#" },
];

export function AiCallsKeypadTransferSection() {
  const t = useTranslations("AiCallsProductPage.keypad");
  const [key, setKey] = useState<KeyId>("other");
  const [missed, setMissed] = useState(false);
  const transferring = key !== "other" && !missed;
  const staying = key === "other";
  const DestIcon = staying || missed ? BotIcon : Building2Icon;

  function choose(next: KeyId) {
    setKey(next);
    setMissed(false);
  }

  return (
    <section id="ai-calls-keypad" className="ac-section ac-section--keypad border-t border-line" aria-labelledby="ai-calls-keypad-title">
      <Container className="section">
        <div className="ac-stack">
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

          <div className="ac-stage">
            <div className="ac-route">
              <div className="ac-pad" role="radiogroup" aria-label={t("padLabel")}>
                {PAD.map((item) =>
                  item.live ? (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={key === item.live}
                      onClick={() => choose(item.live as KeyId)}
                    >
                      <strong>{item.live === "other" ? t("otherDigit") : item.mark}</strong>
                      <span>{t(`keys.${item.live}`)}</span>
                    </button>
                  ) : (
                    <span key={item.id} className="ac-pad__ghost" aria-hidden="true">
                      {item.mark}
                    </span>
                  ),
                )}
              </div>

              <div className="ac-route__board">
                <ol className="ac-route__steps">
                  <li className="ac-route__step is-hot">
                    <PhoneIncomingIcon aria-hidden="true" />
                    <span>{t("steps.call")}</span>
                    <strong>{t("padLabel")}</strong>
                  </li>
                  <li className="ac-route__step is-hot">
                    <span className="ac-route__digit" aria-hidden="true">
                      {key === "other" ? t("otherDigit") : key}
                    </span>
                    <span>{t("steps.key")}</span>
                    <strong>{t(`keys.${key}`)}</strong>
                  </li>
                  <li className={cn("ac-route__step", transferring && "is-ring", missed && "is-back", staying && "is-hot")}>
                    <DestIcon aria-hidden="true" />
                    <span>{missed ? t("fallbackTitle") : staying ? t("steps.stay") : t("steps.desk")}</span>
                    <strong>
                      {transferring ? (
                        <>
                          <i className="ac-route__dot" aria-hidden="true" />
                          {t(`keys.${key}`)}
                        </>
                      ) : missed ? (
                        t("assistantTitle")
                      ) : (
                        t("assistantTitle")
                      )}
                    </strong>
                  </li>
                </ol>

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
          </div>
        </div>
      </Container>
    </section>
  );
}
