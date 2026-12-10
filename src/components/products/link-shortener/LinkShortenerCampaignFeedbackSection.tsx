import Image from "next/image";
import {
  HeadsetIcon,
  MegaphoneIcon,
  RefreshCwIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";

import "./link-shortener-sections.css";
import "./link-shortener-feedback.css";

export function LinkShortenerCampaignFeedbackSection() {
  const t = useTranslations("LinkShortenerProductPage.feedback");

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
