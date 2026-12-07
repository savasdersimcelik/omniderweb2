"use client";

import { useState } from "react";
import Image from "next/image";
import { CalendarClockIcon, GlobeIcon, MailIcon, ServerIcon, UsersIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./email-campaign.css";

type ModeId = "once" | "recurring";
type SourceId = "gmail" | "outlook" | "domain" | "smtp";

const MODES = [
  { id: "once", source: "domain" },
  { id: "recurring", source: "gmail" },
] as const satisfies ReadonlyArray<{ id: ModeId; source: SourceId }>;

const SOURCES = ["gmail", "outlook", "domain", "smtp"] as const;

const SOURCE_ICONS = {
  gmail: "/icons/platforms/gmail.png",
  outlook: "/icons/platforms/outlook.png",
} as const;

function SourceMark({ id }: { id: SourceId }) {
  if (id === "domain") {
    return <GlobeIcon className="h-4 w-4" aria-hidden="true" />;
  }

  if (id === "smtp") {
    return <ServerIcon className="h-4 w-4" aria-hidden="true" />;
  }

  return (
    <Image
      src={SOURCE_ICONS[id]}
      alt=""
      width={16}
      height={16}
      className="h-4 w-4 object-contain"
      unoptimized
    />
  );
}

export function EmailCampaignSection() {
  const t = useTranslations("EmailProductPage.campaigns");
  const [modeId, setModeId] = useState<ModeId>("once");
  const active = MODES.find((item) => item.id === modeId) ?? MODES[0];

  return (
    <section
      id="email-campaigns"
      className={cn("ep-campaign border-t border-line", `is-${active.source}`)}
      aria-labelledby="email-campaigns-title"
    >
      <Container className="py-16 sm:py-20 lg:py-24">
        <header className="section-intro ep-campaign__header">
          <div>
            <p className="wa-section-label">{t("eyebrow")}</p>
            <h2 id="email-campaigns-title" className="heading-section ep-campaign__title mt-3">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="ep-campaign__board">
          <div className="ep-campaign__modes" role="tablist" aria-label={t("eyebrow")}>
            {MODES.map((mode) => {
              const selected = mode.id === modeId;

              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  id={`email-campaign-${mode.id}`}
                  aria-selected={selected}
                  aria-controls="email-campaign-panel"
                  className={cn("ep-campaign__mode", selected && "is-on")}
                  onClick={() => setModeId(mode.id)}
                >
                  {t(`modes.${mode.id}`)}
                </button>
              );
            })}
          </div>

          <div
            id="email-campaign-panel"
            role="tabpanel"
            aria-labelledby={`email-campaign-${modeId}`}
            className="ep-campaign__panel"
          >
            <ol className="ep-campaign__steps">
              <li className="ep-campaign__step">
                <UsersIcon className="ep-campaign__step-icon" aria-hidden="true" />
                <div>
                  <p className="ep-campaign__kicker">{t("fields.list")}</p>
                  <p className="ep-campaign__value">{t(`${modeId}.list`)}</p>
                  <p className="ep-campaign__meta">{t(`${modeId}.count`)}</p>
                </div>
              </li>
              <li className="ep-campaign__step">
                <CalendarClockIcon className="ep-campaign__step-icon" aria-hidden="true" />
                <div>
                  <p className="ep-campaign__kicker">{t("fields.time")}</p>
                  <p className="ep-campaign__value">{t(`${modeId}.time`)}</p>
                  <p className="ep-campaign__meta">{t(`${modeId}.timeNote`)}</p>
                </div>
              </li>
              <li className="ep-campaign__step">
                <span className="ep-campaign__step-icon ep-campaign__source-mark">
                  <SourceMark id={active.source} />
                </span>
                <div className="min-w-0">
                  <p className="ep-campaign__kicker">{t("fields.from")}</p>
                  <p className="ep-campaign__value">{t(`${modeId}.from`)}</p>
                  <ul className="ep-campaign__sources">
                    {SOURCES.map((source) => (
                      <li
                        key={source}
                        className={cn(
                          "ep-campaign__source",
                          source === active.source && "is-on",
                        )}
                      >
                        <SourceMark id={source} />
                        <span>{t(`sources.${source}`)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </ol>

            <article className="ep-campaign__draft" aria-label={t("fields.draft")}>
              <header className="ep-campaign__draft-head">
                <MailIcon className="h-4 w-4" aria-hidden="true" />
                <span>{t(`${modeId}.timeNote`)}</span>
              </header>
              <dl className="ep-campaign__draft-meta">
                <div>
                  <dt>{t("fields.from")}</dt>
                  <dd>{t(`${modeId}.from`)}</dd>
                </div>
                <div>
                  <dt>{t("fields.to")}</dt>
                  <dd>
                    {t(`${modeId}.to`)}
                    <span> · {t(`${modeId}.count`)}</span>
                  </dd>
                </div>
                <div>
                  <dt>{t("fields.subject")}</dt>
                  <dd>{t(`${modeId}.subject`)}</dd>
                </div>
              </dl>
              <p className="ep-campaign__draft-body">{t(`${modeId}.body`)}</p>
              <footer className="ep-campaign__draft-foot">{t(`${modeId}.time`)}</footer>
            </article>
          </div>

          <p className="sr-only" aria-live="polite">
            {t(`status.${modeId}`)}
          </p>
        </div>
      </Container>
    </section>
  );
}
