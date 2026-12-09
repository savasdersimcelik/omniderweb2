"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Link2Icon,
  MessageSquareIcon,
  MousePointerClickIcon,
  RouteIcon,
  UsersIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { getPlatformIconSrc, type PlatformIconId } from "@/config/platforms";
import { cn } from "@/lib/utils";

import "./link-shortener-sections.css";
import "./link-shortener-contacts.css";

const FILTERS = ["all", "clicked", "opened", "silent"] as const;

const PEOPLE = [
  { id: "ahmet", bucket: "clicked", channel: "whatsapp" },
  { id: "selin", bucket: "opened", channel: "email" },
  { id: "mert", bucket: "silent", channel: "email" },
  { id: "elif", bucket: "clicked", channel: "instagram" },
  { id: "can", bucket: "opened", channel: "sms" },
  { id: "deniz", bucket: "clicked", channel: "telegram" },
  { id: "ayse", bucket: "silent", channel: "messenger" },
] as const;

const CHAIN = ["campaign", "run", "message", "contact", "link"] as const;

type FilterId = (typeof FILTERS)[number];
type PersonId = (typeof PEOPLE)[number]["id"];
type BucketId = (typeof PEOPLE)[number]["bucket"];

const BUCKET_BADGE: Record<BucketId, "success-light" | "warning-light" | "outline"> = {
  clicked: "success-light",
  opened: "warning-light",
  silent: "outline",
};

const CHAIN_ICON = {
  campaign: RouteIcon,
  run: UsersIcon,
  message: MessageSquareIcon,
  contact: UsersIcon,
  link: Link2Icon,
} as const;

export function LinkShortenerContactAttributionSection() {
  const t = useTranslations("LinkShortenerProductPage.contacts");
  const [filter, setFilter] = useState<FilterId>("all");
  const [selected, setSelected] = useState<PersonId>("ahmet");

  const rows = useMemo(
    () => PEOPLE.filter((row) => filter === "all" || row.bucket === filter),
    [filter],
  );

  const active =
    rows.find((row) => row.id === selected) ?? rows[0] ?? PEOPLE[0];

  const onFilter = (id: FilterId) => {
    setFilter(id);
    const next = PEOPLE.filter((row) => id === "all" || row.bucket === id);
    if (next.length && !next.some((row) => row.id === selected)) {
      setSelected(next[0].id);
    }
  };

  const onSelect = (id: PersonId) => {
    setSelected(id);
  };

  return (
    <section
      id="link-shortener-contacts"
      className="ls-section border-t border-line"
      aria-labelledby="link-shortener-contacts-title"
    >
      <Container className="section">
        <div className="ls-stack">
          <header className="section-intro ls-copy">
            <p className="wa-section-label">
              <MousePointerClickIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="link-shortener-contacts-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="ls-widget ls-attr" aria-label={t("widgetLabel")}>
            <div className="ls-attr__meta">
              <div>
                <strong>{t("runTitle")}</strong>
                <p>{t("runMeta")}</p>
              </div>
              <Badge variant="info-light" radius="full">
                {t("run")}
              </Badge>
            </div>

            <div
              className="ls-attr__filters"
              role="tablist"
              aria-label={t("filtersLabel")}
            >
              {FILTERS.map((id) => {
                const on = filter === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    className={cn("ls-attr__filter", on && "is-on")}
                    onClick={() => onFilter(id)}
                  >
                    {t(`filters.${id}`)}
                  </button>
                );
              })}
            </div>

            {rows.length === 0 ? (
              <div className="ls-attr__empty">
                <p>{t("empty")}</p>
                <button
                  type="button"
                  className="ls-attr__reset"
                  onClick={() => onFilter("all")}
                >
                  {t("reset")}
                </button>
              </div>
            ) : (
              <div className="ls-attr__body">
                <ul className="ls-attr__list" aria-label={t("listLabel")}>
                  {rows.map((row) => {
                    const on = active.id === row.id;
                    const icon = getPlatformIconSrc(
                      row.channel as PlatformIconId,
                    );
                    return (
                      <li key={row.id}>
                        <button
                          type="button"
                          className={cn("ls-attr__person", on && "is-on")}
                          aria-pressed={on}
                          onClick={() => onSelect(row.id)}
                        >
                          <span className="ls-attr__avatar" aria-hidden="true">
                            {t(`rows.${row.id}.initials`)}
                          </span>
                          <span className="ls-attr__who">
                            <strong>{t(`rows.${row.id}.name`)}</strong>
                            <em>
                              {icon ? (
                                <Image
                                  src={icon}
                                  alt=""
                                  width={14}
                                  height={14}
                                  unoptimized
                                />
                              ) : null}
                              {t(`rows.${row.id}.channel`)}
                            </em>
                          </span>
                          <span className="ls-attr__stats" aria-hidden="true">
                            <span>
                              <small>{t("opens")}</small>
                              <b>{t(`rows.${row.id}.opens`)}</b>
                            </span>
                            <span>
                              <small>{t("clicks")}</small>
                              <b>{t(`rows.${row.id}.clicks`)}</b>
                            </span>
                          </span>
                          <span className="ls-attr__badge">
                            <Badge variant={BUCKET_BADGE[row.bucket]} radius="full">
                              {t(`filters.${row.bucket}`)}
                            </Badge>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <aside
                  key={active.id}
                  className="ls-attr__detail motion-reduce:animate-none"
                  aria-label={t("chainLabel")}
                >
                  <div className="ls-attr__detail-head">
                    <div>
                      <strong>{t(`rows.${active.id}.name`)}</strong>
                      <p>{t(`rows.${active.id}.summary`)}</p>
                    </div>
                    <Badge variant={BUCKET_BADGE[active.bucket]} radius="full">
                      {t(`filters.${active.bucket}`)}
                    </Badge>
                  </div>

                  <ol className="ls-attr__chain">
                    {CHAIN.map((step, index) => {
                      const Icon = CHAIN_ICON[step];
                      return (
                        <li key={step}>
                          <span className="ls-attr__step-icon" aria-hidden="true">
                            <Icon />
                          </span>
                          <span className="ls-attr__step-copy">
                            <small>
                              {t(`chain.${step}.label`)}
                              {index < CHAIN.length - 1 ? (
                                <span className="sr-only"> → </span>
                              ) : null}
                            </small>
                            <strong>
                              {step === "contact"
                                ? t(`rows.${active.id}.name`)
                                : step === "link"
                                  ? t(`rows.${active.id}.shortUrl`)
                                  : t(`chain.${step}.value`)}
                            </strong>
                          </span>
                        </li>
                      );
                    })}
                  </ol>

                  <dl className="ls-attr__facts">
                    <div>
                      <dt>{t("opens")}</dt>
                      <dd>{t(`rows.${active.id}.opens`)}</dd>
                    </div>
                    <div>
                      <dt>{t("clicks")}</dt>
                      <dd>{t(`rows.${active.id}.clicks`)}</dd>
                    </div>
                    <div>
                      <dt>{t("last")}</dt>
                      <dd>{t(`rows.${active.id}.last`)}</dd>
                    </div>
                  </dl>
                </aside>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
