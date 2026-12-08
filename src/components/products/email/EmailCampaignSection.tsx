"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CalendarClockIcon,
  GlobeIcon,
  MailIcon,
  RepeatIcon,
  SendIcon,
  ServerIcon,
  UsersIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { IconTile } from "@/components/reui/icon-tile";
import { cn } from "@/lib/utils";

import "./email-campaign.css";

type ModeId = "once" | "recurring";
type SourceId = "gmail" | "outlook" | "domain" | "smtp";

const MODES = [
  {
    id: "once",
    source: "domain",
    ModeIcon: SendIcon,
    badge: "primary-light" as const,
  },
  {
    id: "recurring",
    source: "gmail",
    ModeIcon: RepeatIcon,
    badge: "info-light" as const,
  },
] as const satisfies ReadonlyArray<{
  id: ModeId;
  source: SourceId;
  ModeIcon: typeof SendIcon;
  badge: "primary-light" | "info-light";
}>;

const SOURCES = ["gmail", "outlook", "domain", "smtp"] as const;

const SOURCE_ICONS = {
  gmail: "/icons/platforms/gmail.png",
  outlook: "/icons/platforms/outlook.png",
} as const;

function SourceMark({ id }: { id: SourceId }) {
  if (id === "domain") {
    return <GlobeIcon className="size-3.5" aria-hidden="true" />;
  }

  if (id === "smtp") {
    return <ServerIcon className="size-3.5" aria-hidden="true" />;
  }

  return (
    <Image
      src={SOURCE_ICONS[id]}
      alt=""
      width={14}
      height={14}
      className="size-3.5 object-contain"
      unoptimized
    />
  );
}

export function EmailCampaignSection() {
  const t = useTranslations("EmailProductPage.campaigns");
  const [modeId, setModeId] = useState<ModeId>("once");
  const active = MODES.find((item) => item.id === modeId) ?? MODES[0];
  const ModeIcon = active.ModeIcon;

  return (
    <section
      id="email-campaigns"
      className="ep-campaign border-t border-line"
      aria-labelledby="email-campaigns-title"
    >
      <Container className="section">
        <header className="section-intro ep-campaign__header">
          <p className="wa-section-label">
            <CalendarClockIcon aria-hidden="true" />
            {t("eyebrow")}
          </p>
          <h2
            id="email-campaigns-title"
            className="heading-section mt-3 text-balance"
          >
            {t("title")}
          </h2>
          <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>
        </header>

        <div className="ep-campaign__board motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none">
          <div className="ep-campaign__bar">
            <div className="ep-campaign__bar-title">
              <IconTile
                variant="soft"
                size="sm"
                aria-hidden="true"
                className="ep-campaign__bar-tile"
              >
                <ModeIcon />
              </IconTile>
              <div className="min-w-0">
                <p className="ep-campaign__kicker">{t("liveLabel")}</p>
                <p className="ep-campaign__bar-name">{t(`modes.${modeId}`)}</p>
              </div>
            </div>
            <Badge variant={active.badge} radius="full">
              {t(`${modeId}.timeNote`)}
            </Badge>
          </div>

          <div
            className="ep-campaign__modes"
            role="tablist"
            aria-label={t("modesLabel")}
          >
            {MODES.map((mode) => {
              const selected = mode.id === modeId;
              const Icon = mode.ModeIcon;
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
                  <Icon className="size-3.5" aria-hidden="true" />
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
                <IconTile
                  variant="soft"
                  size="default"
                  aria-hidden="true"
                  className="ep-campaign__step-tile"
                >
                  <UsersIcon />
                </IconTile>
                <div className="min-w-0">
                  <p className="ep-campaign__kicker">{t("fields.list")}</p>
                  <p className="ep-campaign__value">{t(`${modeId}.list`)}</p>
                  <p className="ep-campaign__meta">{t(`${modeId}.count`)}</p>
                </div>
              </li>
              <li className="ep-campaign__step">
                <IconTile
                  variant="soft"
                  size="default"
                  aria-hidden="true"
                  className="ep-campaign__step-tile"
                >
                  <CalendarClockIcon />
                </IconTile>
                <div className="min-w-0">
                  <p className="ep-campaign__kicker">{t("fields.time")}</p>
                  <p className="ep-campaign__value">{t(`${modeId}.time`)}</p>
                  <p className="ep-campaign__meta">{t(`${modeId}.timeNote`)}</p>
                </div>
              </li>
              <li className="ep-campaign__step">
                <span className="ep-campaign__source-tile" aria-hidden="true">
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
                          `is-${source}`,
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
                <div className="ep-campaign__draft-title">
                  <MailIcon className="size-3.5" aria-hidden="true" />
                  <span>{t("fields.draft")}</span>
                </div>
                <Badge variant="success-light" radius="full">
                  {t("queuedBadge")}
                </Badge>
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
                    <span className="ep-campaign__draft-count">
                      {" · "}
                      {t(`${modeId}.count`)}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>{t("fields.subject")}</dt>
                  <dd>{t(`${modeId}.subject`)}</dd>
                </div>
              </dl>

              <p
                key={modeId}
                className="ep-campaign__draft-body motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none"
              >
                {t(`${modeId}.body`)}
              </p>

              <footer className="ep-campaign__draft-foot">
                <CalendarClockIcon className="size-3.5" aria-hidden="true" />
                <span>{t(`${modeId}.time`)}</span>
              </footer>
            </article>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {t(`status.${modeId}`)}
        </p>
      </Container>
    </section>
  );
}
