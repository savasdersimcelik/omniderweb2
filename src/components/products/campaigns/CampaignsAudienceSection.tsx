"use client";

import { useMemo } from "react";
import {
  FileSpreadsheetIcon,
  FilterIcon,
  UsersIcon,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { RegisterCtaLink } from "@/components/cta";
import { DemoRequestButton } from "@/components/demo";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";

import "./campaigns-sections.css";
import "./campaigns-audience.css";

const MODES = ["static", "dynamic", "import"] as const;
type ModeId = (typeof MODES)[number];

const MODE_ICON = {
  static: UsersIcon,
  dynamic: FilterIcon,
  import: FileSpreadsheetIcon,
} as const;

const MODE_BADGE_VARIANT = {
  static: "primary-light",
  dynamic: "info-light",
  import: "success-light",
} as const;

const MODE_ESTIMATE = {
  static: 3,
  dynamic: 1480,
  import: 320,
} as const;

const STATIC_PEOPLE = ["p1", "p2", "p3"] as const;
const DYNAMIC_TAGS = ["vip", "active"] as const;
const IMPORT_ROWS = ["r1", "r2"] as const;

export function CampaignsAudienceSection() {
  const t = useTranslations("CampaignsProductPage.audience");
  const tHero = useTranslations("ProductHero");
  const locale = useLocale();
  const format = useMemo(
    () => new Intl.NumberFormat(locale === "tr" ? "tr-TR" : "en-US"),
    [locale],
  );

  return (
    <section
      id="campaigns-audience"
      className="cp-section cp-section--audience border-t border-line"
      aria-labelledby="campaigns-audience-title"
    >
      <Container className="section">
        <header className="section-intro cp-aud__intro">
          <div>
            <p className="wa-section-label">
              <UsersIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="campaigns-audience-title" className="heading-section mt-3">
              {t("title")}
            </h2>
          </div>
          <div className="cp-aud__intro-side">
            <p className="text-body text-pretty">{t("subtitle")}</p>
            <div className="flex flex-wrap items-center gap-2">
              <DemoRequestButton
                placement="campaigns-audience"
                source="campaigns-audience"
                className="btn-primary"
              >
                {tHero("ctaPrimary")}
              </DemoRequestButton>
              <RegisterCtaLink
                placement="campaigns-audience"
                className="btn-secondary"
              >
                {tHero("ctaSecondary")}
              </RegisterCtaLink>
            </div>
          </div>
        </header>

        <div className="cp-aud-grid">
          {MODES.map((id) => {
            const Icon = MODE_ICON[id];
            const estimate = format.format(MODE_ESTIMATE[id]);
            return (
              <article key={id} className="cp-aud-card" data-mode={id}>
                <div className="cp-aud-card__mesh" aria-hidden="true" />
                <header className="cp-aud-card__header">
                  <div className="cp-aud-card__heading">
                    <Icon aria-hidden="true" />
                    <h3>{t(`modes.${id}.title`)}</h3>
                  </div>
                  <p>{t(`modes.${id}.blurb`)}</p>
                </header>

                <div className="cp-aud-card__preview">
                  <div className="cp-aud-card__frame">
                    <div className="cp-aud-card__sheet">
                      <div className="cp-aud-card__sheet-top">
                        <p className="cp-aud-card__caption">
                          <Icon aria-hidden="true" />
                          {t(`modes.${id}.tab`)}
                        </p>
                        <Badge variant={MODE_BADGE_VARIANT[id]} radius="full">
                          {t(`${id}.badge`)}
                        </Badge>
                      </div>

                      <AudiencePreview id={id} t={t} />

                      <p className="cp-aud-card__meta">
                        <strong className="tabular-nums">
                          {t(`${id}.estimate`, { count: estimate })}
                        </strong>
                        <span>{t(`${id}.ruleHint`)}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function AudiencePreview({
  id,
  t,
}: {
  id: ModeId;
  t: (key: string) => string;
}) {
  if (id === "static") {
    return (
      <ul className="cp-aud-card__people">
        {STATIC_PEOPLE.map((key) => (
          <li key={key}>
            <span className="cp-aud-card__avatar" aria-hidden="true">
              {t(`static.people.${key}.initials`)}
            </span>
            <span className="cp-aud-card__person">
              <strong>{t(`static.people.${key}.name`)}</strong>
              <span>{t(`static.people.${key}.detail`)}</span>
            </span>
          </li>
        ))}
      </ul>
    );
  }

  if (id === "dynamic") {
    return (
      <div className="cp-aud-card__filters">
        <p className="cp-aud-card__filter-label">{t("dynamic.includeLabel")}</p>
        <div className="cp-aud-card__chips">
          {DYNAMIC_TAGS.map((tag) => (
            <span key={tag} className="cp-aud-card__chip is-on">
              {t(`dynamic.tags.${tag}`)}
            </span>
          ))}
          <span className="cp-aud-card__chip">{t("dynamic.operators.and")}</span>
        </div>
        <p className="cp-aud-card__filter-label">{t("dynamic.excludeLabel")}</p>
        <div className="cp-aud-card__chips">
          <span className="cp-aud-card__chip is-exclude">
            {t("dynamic.tags.cancel")}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="cp-aud-card__import">
      <div className="cp-aud-card__file">
        <FileSpreadsheetIcon aria-hidden="true" />
        <span className="min-w-0">
          <strong>{t("import.fileName")}</strong>
          <span>{t("import.fileMeta")}</span>
        </span>
      </div>
      <ul className="cp-aud-card__rows">
        {IMPORT_ROWS.map((key) => (
          <li key={key}>
            <strong>{t(`import.rows.${key}.name`)}</strong>
            <span>{t(`import.rows.${key}.channel`)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
