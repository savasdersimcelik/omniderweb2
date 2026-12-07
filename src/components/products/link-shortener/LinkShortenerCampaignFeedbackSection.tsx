"use client";

import { useState } from "react";
import { MegaphoneIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./link-shortener-sections.css";

const RULES = ["hot", "quiet"] as const;

type RuleId = (typeof RULES)[number];

export function LinkShortenerCampaignFeedbackSection() {
  const t = useTranslations("LinkShortenerProductPage.feedback");
  const [rule, setRule] = useState<RuleId>("hot");

  return (
    <section
      id="link-shortener-feedback"
      className="ls-section border-t border-line"
      aria-labelledby="link-shortener-feedback-title"
    >
      <Container className="section">
        <div className="ls-split">
          <header className="section-intro ls-copy">
            <p className="wa-section-label">
              <MegaphoneIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="link-shortener-feedback-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="ls-widget ls-board">
            <div className="ls-rules" role="radiogroup" aria-label={t("rulesLabel")}>
              {RULES.map((id) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  className={cn("ls-rule", rule === id && "is-on")}
                  aria-checked={rule === id}
                  onClick={() => setRule(id)}
                >
                  <strong>{t(`rules.${id}.when`)}</strong>
                  <span>{t(`rules.${id}.then`)}</span>
                </button>
              ))}
            </div>
            <p className="ls-note">{t(`rules.${rule}.result`)}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
