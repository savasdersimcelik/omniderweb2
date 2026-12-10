"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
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
import { cn } from "@/lib/utils";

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

export function CampaignsAudienceSection() {
  const t = useTranslations("CampaignsProductPage.audience");
  const tHero = useTranslations("ProductHero");
  const locale = useLocale();
  const format = useMemo(
    () => new Intl.NumberFormat(locale === "tr" ? "tr-TR" : "en-US"),
    [locale],
  );

  const [mode, setMode] = useState<ModeId>("dynamic");
  const estimate = format.format(MODE_ESTIMATE[mode]);

  return (
    <section
      id="campaigns-audience"
      className="cp-section cp-section--audience border-t border-line"
      aria-labelledby="campaigns-audience-title"
    >
      <Container className="section">
        <div className="cp-split">
          <header className="section-intro cp-copy">
            <p className="wa-section-label">
              <UsersIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="campaigns-audience-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
            <ul className="cp-aud-points">
              {MODES.map((id) => (
                <li key={id}>
                  <span className="cp-aud-points__dot" aria-hidden="true" />
                  <span>
                    <strong>{t(`modes.${id}.title`)}</strong>
                    <span>{t(`modes.${id}.blurb`)}</span>
                  </span>
                </li>
              ))}
            </ul>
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
          </header>

          <article
            className="cp-widget cp-visual-frame"
            aria-label={t("widgetLabel")}
          >
            <Image
              src="/images/products/campaigns/audience-segments.jpg"
              alt={t("widgetLabel")}
              width={1200}
              height={900}
              className="w-full object-cover"
            />
            <div className="cp-visual-overlay">
              <div
                className="cp-aud-modes w-full"
                role="tablist"
                aria-label={t("modesLabel")}
              >
                {MODES.map((id) => {
                  const Icon = MODE_ICON[id];
                  const active = mode === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={cn("cp-aud-mode", active && "is-on")}
                      onClick={() => setMode(id)}
                    >
                      <Icon aria-hidden="true" />
                      <span>{t(`modes.${id}.tab`)}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex w-full flex-wrap items-center justify-between gap-2 pt-1">
                <div className="min-w-0">
                  <strong className="block text-sm font-semibold tabular-nums">
                    {t(`${mode}.estimate`, { count: estimate })}
                  </strong>
                  <p className="m-0 text-xs text-(--cp-muted)">
                    {t(`${mode}.ruleHint`)}
                  </p>
                </div>
                <Badge variant={MODE_BADGE_VARIANT[mode]} radius="full">
                  {t(`${mode}.badge`)}
                </Badge>
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
