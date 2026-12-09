import {
  BarChart3Icon,
  KeyRoundIcon,
  LayoutDashboardIcon,
  ShieldCheckIcon,
  TicketIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { cn } from "@/lib/utils";

import "./link-shortener-sections.css";
import "./link-shortener-sso.css";

const STEPS = [
  { id: "panel", Icon: LayoutDashboardIcon, badge: "primary-light" },
  { id: "ticket", Icon: TicketIcon, badge: "info-light" },
  { id: "portal", Icon: BarChart3Icon, badge: "success-light" },
] as const;

const GUARANTEES = [
  { id: "plan", Icon: ShieldCheckIcon, tone: "plan" },
  { id: "fallback", Icon: KeyRoundIcon, tone: "fallback" },
] as const;

export function LinkShortenerSsoPortalSection() {
  const t = useTranslations("LinkShortenerProductPage.sso");

  return (
    <section
      id="link-shortener-sso"
      className="ls-section border-t border-line"
      aria-labelledby="link-shortener-sso-title"
    >
      <Container className="section">
        <div className="ls-stack">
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

          <div className="ls-widget ls-sso" aria-label={t("widgetLabel")}>
            <div className="ls-sso__meta">
              <div>
                <strong>{t("accountTitle")}</strong>
                <p>{t("accountMeta")}</p>
              </div>
              <Badge variant="primary-light" radius="full">
                {t("accountBadge")}
              </Badge>
            </div>

            <div className="ls-sso__stage">
              <ol className="ls-sso__steps" aria-label={t("pathLabel")}>
                {STEPS.map(({ id, Icon, badge }, index) => (
                  <li key={id} className={cn("ls-sso__step", `is-${id}`)}>
                    {index > 0 ? (
                      <span className="ls-sso__bridge" aria-hidden="true" />
                    ) : null}
                    <div className="ls-sso__card">
                      <div className="ls-sso__card-head">
                        <span className="ls-sso__mark" aria-hidden="true">
                          <Icon />
                        </span>
                        <Badge variant={badge} radius="full">
                          {t(`steps.${id}.badge`)}
                        </Badge>
                      </div>
                      <strong>{t(`steps.${id}.title`)}</strong>
                      <p>{t(`steps.${id}.body`)}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div
                className="ls-sso__guarantees"
                role="list"
                aria-label={t("guaranteesLabel")}
              >
                {GUARANTEES.map(({ id, Icon, tone }) => (
                  <div
                    key={id}
                    role="listitem"
                    className={cn("ls-sso__guarantee", `is-${tone}`)}
                  >
                    <span className="ls-sso__guarantee-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <div className="min-w-0">
                      <strong>{t(`guarantees.${id}.label`)}</strong>
                      <p>{t(`guarantees.${id}.body`)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
