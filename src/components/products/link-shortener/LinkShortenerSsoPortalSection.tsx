"use client";

import { KeyRoundIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";

import "./link-shortener-sections.css";

const STEPS = ["panel", "ticket", "portal"] as const;

export function LinkShortenerSsoPortalSection() {
  const t = useTranslations("LinkShortenerProductPage.sso");

  return (
    <section
      id="link-shortener-sso"
      className="ls-section border-t border-line"
      aria-labelledby="link-shortener-sso-title"
    >
      <Container className="section">
        <div className="ls-split ls-split--widget-lead">
          <header className="section-intro ls-copy">
            <p className="wa-section-label">
              <KeyRoundIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="link-shortener-sso-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="ls-widget ls-board">
            <ol className="ls-path" aria-label={t("pathLabel")}>
              {STEPS.map((id) => (
                <li key={id}>
                  <strong>{t(`steps.${id}.title`)}</strong>
                  <span>{t(`steps.${id}.body`)}</span>
                </li>
              ))}
            </ol>
            <ul className="ls-badges">
              <li>{t("plan")}</li>
              <li>{t("fallback")}</li>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
