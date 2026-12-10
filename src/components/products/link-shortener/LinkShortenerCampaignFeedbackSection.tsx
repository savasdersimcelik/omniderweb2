"use client";

import Image from "next/image";
import {
  HeadsetIcon,
  MegaphoneIcon,
  RefreshCwIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { RegisterCtaLink } from "@/components/cta";
import { DemoRequestButton } from "@/components/demo";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";

import "./link-shortener-sections.css";
import "./link-shortener-feedback.css";

const POINTS = ["signal", "hot", "quiet"] as const;

export function LinkShortenerCampaignFeedbackSection() {
  const t = useTranslations("LinkShortenerProductPage.feedback");
  const tHero = useTranslations("ProductHero");

  return (
    <section
      id="link-shortener-feedback"
      className="ls-section ls-section--feedback border-t border-line"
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
            <p className="text-body text-pretty text-ink-muted">{t("body")}</p>
            <ul className="ls-feedback-points">
              {POINTS.map((id) => (
                <li key={id}>
                  <span className="ls-feedback-points__dot" aria-hidden="true" />
                  <span>
                    <strong>{t(`points.${id}.title`)}</strong>
                    <span>{t(`points.${id}.blurb`)}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-2">
              <DemoRequestButton
                placement="link-shortener-feedback"
                source="link-shortener-feedback"
                className="btn-primary"
              >
                {tHero("ctaPrimary")}
              </DemoRequestButton>
              <RegisterCtaLink
                placement="link-shortener-feedback"
                className="btn-secondary"
              >
                {tHero("ctaSecondary")}
              </RegisterCtaLink>
            </div>
          </header>

          <article className="ls-widget ls-visual-frame" aria-label={t("widgetLabel")}>
            <Image
              src="/images/products/link-shortener/campaign-feedback-flow.jpg"
              alt={t("widgetLabel")}
              width={1400}
              height={788}
              className="w-full object-cover"
            />
            <div className="ls-visual-overlay">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {t("runTitle")}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {t("runMeta")}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="success-light" radius="full" size="sm">
                  <HeadsetIcon className="mr-1 size-3" aria-hidden="true" />
                  {t("rules.hot.then")}
                </Badge>
                <Badge variant="warning-light" radius="full" size="sm">
                  <RefreshCwIcon className="mr-1 size-3" aria-hidden="true" />
                  {t("rules.quiet.then")}
                </Badge>
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
