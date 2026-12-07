"use client";

import { useState } from "react";
import { UsersIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./link-shortener-sections.css";

const FILTERS = ["all", "clicked", "opened", "silent"] as const;
const ROWS = [
  { id: "ahmet", bucket: "clicked" },
  { id: "selin", bucket: "opened" },
  { id: "mert", bucket: "silent" },
] as const;

type FilterId = (typeof FILTERS)[number];

export function LinkShortenerContactAttributionSection() {
  const t = useTranslations("LinkShortenerProductPage.contacts");
  const [filter, setFilter] = useState<FilterId>("all");
  const rows = ROWS.filter((row) => filter === "all" || row.bucket === filter);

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
              <UsersIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="link-shortener-contacts-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="ls-widget ls-board">
            <div className="ls-tabs" role="tablist" aria-label={t("filtersLabel")}>
              {FILTERS.map((id) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  className={cn(filter === id && "is-on")}
                  aria-selected={filter === id}
                  onClick={() => setFilter(id)}
                >
                  {t(`filters.${id}`)}
                </button>
              ))}
            </div>

            {rows.length === 0 ? (
              <div className="ls-empty">
                <p>{t("empty")}</p>
                <button type="button" className="ls-text-btn" onClick={() => setFilter("all")}>
                  {t("reset")}
                </button>
              </div>
            ) : (
              <ul className="ls-people" aria-label={t("listLabel")}>
                {rows.map((row) => (
                  <li key={row.id} className="ls-person">
                    <div>
                      <strong>{t(`rows.${row.id}.name`)}</strong>
                      <div className="ls-person__channel">{t(`rows.${row.id}.channel`)}</div>
                    </div>
                    <dl className="ls-facts">
                      <div>
                        <dt>{t("opens")}</dt>
                        <dd>{t(`rows.${row.id}.opens`)}</dd>
                      </div>
                      <div>
                        <dt>{t("clicks")}</dt>
                        <dd>{t(`rows.${row.id}.clicks`)}</dd>
                      </div>
                      <div>
                        <dt>{t("last")}</dt>
                        <dd>{t(`rows.${row.id}.last`)}</dd>
                      </div>
                    </dl>
                    <span className="ls-run">{t("run")}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
