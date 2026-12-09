import {
  HeadsetIcon,
  MegaphoneIcon,
  MousePointerClickIcon,
  RefreshCwIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { cn } from "@/lib/utils";

import "./link-shortener-sections.css";
import "./link-shortener-feedback.css";

const BRANCHES = [
  { id: "hot", Icon: HeadsetIcon, badge: "success-light" },
  { id: "quiet", Icon: RefreshCwIcon, badge: "warning-light" },
] as const;

export function LinkShortenerCampaignFeedbackSection() {
  const t = useTranslations("LinkShortenerProductPage.feedback");

  return (
    <section
      id="link-shortener-feedback"
      className="ls-section border-t border-line"
      aria-labelledby="link-shortener-feedback-title"
    >
      <Container className="section">
        <div className="ls-stack">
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

          <div className="ls-widget ls-loop" aria-label={t("widgetLabel")}>
            <div className="ls-loop__meta">
              <div>
                <strong>{t("runTitle")}</strong>
                <p>{t("runMeta")}</p>
              </div>
              <Badge variant="primary-light" radius="full">
                {t("runBadge")}
              </Badge>
            </div>

            <div className="ls-loop__stage">
              <div className="ls-loop__source">
                <span className="ls-loop__mark" aria-hidden="true">
                  <MousePointerClickIcon />
                </span>
                <div className="min-w-0">
                  <strong>{t("source.title")}</strong>
                  <p>{t("source.body")}</p>
                </div>
                <Badge variant="info-light" radius="full">
                  {t("source.badge")}
                </Badge>
              </div>

              <div className="ls-loop__fork" aria-hidden="true">
                <span className="ls-loop__stem" />
                <span className="ls-loop__split" />
              </div>

              <div
                className="ls-loop__branches"
                role="list"
                aria-label={t("branchLabel")}
              >
                {BRANCHES.map(({ id, Icon, badge }) => (
                  <article
                    key={id}
                    role="listitem"
                    className={cn("ls-loop__branch", `is-${id}`)}
                  >
                    <div className="ls-loop__branch-head">
                      <span className="ls-loop__branch-icon" aria-hidden="true">
                        <Icon />
                      </span>
                      <Badge variant={badge} radius="full">
                        {t(`rules.${id}.then`)}
                      </Badge>
                    </div>

                    <p className="ls-loop__when">
                      <span>{t("whenLabel")}</span>
                      {t(`rules.${id}.when`)}
                    </p>

                    <div className="ls-loop__person">
                      <span className="ls-loop__avatar" aria-hidden="true">
                        {t(`rules.${id}.initials`)}
                      </span>
                      <div className="min-w-0">
                        <strong>{t(`rules.${id}.person`)}</strong>
                        <span>{t(`rules.${id}.queue`)}</span>
                      </div>
                    </div>

                    <p className="ls-loop__result">{t(`rules.${id}.result`)}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
