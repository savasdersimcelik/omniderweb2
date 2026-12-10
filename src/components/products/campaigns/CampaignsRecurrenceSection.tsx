"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  CalendarClockIcon,
  CalendarDaysIcon,
  CalendarRangeIcon,
  LayoutListIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { RegisterCtaLink } from "@/components/cta";
import { DemoRequestButton } from "@/components/demo";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { cn } from "@/lib/utils";

import "./campaigns-sections.css";
import "./campaigns-recurrence.css";

const MODES = [
  "monthly_days",
  "weekly_days",
  "every_x_days",
  "scheduled_templates",
] as const;

const MODE_ICON = {
  monthly_days: CalendarDaysIcon,
  weekly_days: CalendarRangeIcon,
  every_x_days: CalendarClockIcon,
  scheduled_templates: LayoutListIcon,
} as const;

type ModeId = (typeof MODES)[number];

export function CampaignsRecurrenceSection() {
  const t = useTranslations("CampaignsProductPage.recurrence");
  const tHero = useTranslations("ProductHero");
  const [mode, setMode] = useState<ModeId>("weekly_days");

  const summary = useMemo(() => {
    if (mode === "monthly_days") {
      return t("summary.monthly", { days: "1, 15", time: "10:00" });
    }
    if (mode === "weekly_days") {
      const days = `${t("weekdaysShort.tuesday")}, ${t("weekdaysShort.thursday")}`;
      return t("summary.weekly", { days, time: "10:00" });
    }
    if (mode === "every_x_days") {
      return t("summary.interval", { count: 14, time: "10:00" });
    }
    return t("summary.scheduled");
  }, [mode, t]);

  return (
    <section
      id="campaigns-recurrence"
      className="cp-section cp-section--recurrence border-t border-line"
      aria-labelledby="campaigns-recurrence-title"
    >
      <Container className="section">
        <div className="cp-split">
          <header className="section-intro cp-copy">
            <p className="wa-section-label">
              <CalendarClockIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="campaigns-recurrence-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>

            <div
              className="cp-rec-modes w-full pt-1"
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
                    className={cn("cp-rec-mode", active && "is-on")}
                    onClick={() => setMode(id)}
                  >
                    <Icon aria-hidden="true" />
                    <span>
                      <strong>{t(`modes.${id}.tab`)}</strong>
                      <em>{t(`modes.${id}.hint`)}</em>
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="cp-rec-summary w-full">{summary}</p>

            <div className="flex flex-wrap items-center gap-2">
              <DemoRequestButton
                placement="campaigns-recurrence"
                source="campaigns-recurrence"
                className="btn-primary"
              >
                {tHero("ctaPrimary")}
              </DemoRequestButton>
              <RegisterCtaLink
                placement="campaigns-recurrence"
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
              src="/images/products/campaigns/recurrence-schedule.jpg"
              alt={t("widgetLabel")}
              width={1200}
              height={900}
              className="w-full object-cover"
            />
            <div className="cp-visual-overlay">
              <div className="min-w-0">
                <span className="block text-xs font-medium text-(--cp-muted)">
                  {t(`runs.${mode}.r1.when`)} · {t(`runs.${mode}.r1.channel`)}
                </span>
                <strong className="block truncate text-sm font-semibold">
                  {t(`runs.${mode}.r1.name`)}
                </strong>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="cp-rec-pill">{t("timezone")}</span>
                <Badge variant="primary-light" radius="full">
                  {t(`modes.${mode}.badge`)}
                </Badge>
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
