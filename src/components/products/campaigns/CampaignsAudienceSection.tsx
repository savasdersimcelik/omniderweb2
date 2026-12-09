"use client";

import { useMemo, useState } from "react";
import {
  CheckIcon,
  FileSpreadsheetIcon,
  FilterIcon,
  UploadIcon,
  UsersIcon,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { cn } from "@/lib/utils";

import "./campaigns-sections.css";
import "./campaigns-audience.css";

const MODES = ["static", "dynamic", "import"] as const;
const INCLUDE = ["vip", "active"] as const;
const OPERATORS = ["or", "and"] as const;
const STATIC_PEOPLE = ["p1", "p2", "p3", "p4"] as const;
const IMPORT_ROWS = ["r1", "r2", "r3"] as const;

type ModeId = (typeof MODES)[number];
type IncludeId = (typeof INCLUDE)[number];
type OperatorId = (typeof OPERATORS)[number];
type PersonId = (typeof STATIC_PEOPLE)[number];

const MODE_ICON = {
  static: UsersIcon,
  dynamic: FilterIcon,
  import: FileSpreadsheetIcon,
} as const;

function countDynamic(
  included: Record<IncludeId, boolean>,
  operator: OperatorId,
  excluded: boolean,
) {
  let total = 0;
  if (operator === "or") {
    if (included.vip && included.active) total = 1480;
    else if (included.vip) total = 620;
    else if (included.active) total = 1040;
  } else if (included.vip && included.active) total = 410;
  else if (included.vip) total = 620;
  else if (included.active) total = 1040;

  if (excluded && total > 0) total = Math.max(0, total - 180);
  return total;
}

export function CampaignsAudienceSection() {
  const t = useTranslations("CampaignsProductPage.audience");
  const locale = useLocale();
  const format = useMemo(
    () => new Intl.NumberFormat(locale === "tr" ? "tr-TR" : "en-US"),
    [locale],
  );

  const [mode, setMode] = useState<ModeId>("dynamic");
  const [selectedPeople, setSelectedPeople] = useState<Record<PersonId, boolean>>({
    p1: true,
    p2: true,
    p3: false,
    p4: true,
  });
  const [included, setIncluded] = useState<Record<IncludeId, boolean>>({
    vip: true,
    active: true,
  });
  const [operator, setOperator] = useState<OperatorId>("or");
  const [excluded, setExcluded] = useState(true);
  const [imported, setImported] = useState(false);

  const staticCount = STATIC_PEOPLE.filter((id) => selectedPeople[id]).length;
  const dynamicCount = useMemo(
    () => countDynamic(included, operator, excluded),
    [included, operator, excluded],
  );
  const hasDynamicRule = included.vip || included.active;
  const importCount = imported ? 320 : 0;

  const estimate =
    mode === "static"
      ? staticCount
      : mode === "dynamic"
        ? dynamicCount
        : importCount;

  const estimateLabel =
    mode === "static"
      ? t("static.estimate", { count: format.format(estimate) })
      : mode === "dynamic"
        ? hasDynamicRule
          ? t("dynamic.estimate", { count: format.format(estimate) })
          : t("dynamic.empty")
        : imported
          ? t("import.estimate", { count: format.format(estimate) })
          : t("import.empty");

  return (
    <section
      id="campaigns-audience"
      className="cp-section border-t border-line"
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
          </header>

          <div className="cp-widget cp-aud" aria-label={t("widgetLabel")}>
            <div
              className="cp-aud-modes"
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

            <div
              key={mode}
              role="tabpanel"
              className="cp-aud-panel motion-reduce:animate-none"
            >
              {mode === "static" ? (
                <>
                  <div className="cp-aud-panel__head">
                    <div>
                      <strong>{t("static.panelTitle")}</strong>
                      <p>{t("static.panelHint")}</p>
                    </div>
                    <Badge variant="primary-light" radius="full">
                      {t("static.badge")}
                    </Badge>
                  </div>
                  <ul className="cp-aud-people">
                    {STATIC_PEOPLE.map((id) => {
                      const on = selectedPeople[id];
                      return (
                        <li key={id}>
                          <button
                            type="button"
                            className={cn("cp-aud-person", on && "is-on")}
                            aria-pressed={on}
                            onClick={() =>
                              setSelectedPeople((current) => ({
                                ...current,
                                [id]: !current[id],
                              }))
                            }
                          >
                            <span className="cp-aud-person__avatar" aria-hidden="true">
                              {t(`static.people.${id}.initials`)}
                            </span>
                            <span className="cp-aud-person__meta">
                              <strong>{t(`static.people.${id}.name`)}</strong>
                              <span>{t(`static.people.${id}.detail`)}</span>
                            </span>
                            <span
                              className={cn("cp-aud-check", on && "is-on")}
                              aria-hidden="true"
                            >
                              <CheckIcon />
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </>
              ) : null}

              {mode === "dynamic" ? (
                <>
                  <div className="cp-aud-panel__head">
                    <div>
                      <strong>{t("dynamic.panelTitle")}</strong>
                      <p>{t("dynamic.panelHint")}</p>
                    </div>
                    <Badge variant="info-light" radius="full">
                      {t("dynamic.badge")}
                    </Badge>
                  </div>

                  <div className="cp-aud-field">
                    <span>{t("dynamic.includeLabel")}</span>
                    <div className="cp-aud-chips">
                      {INCLUDE.map((id) => (
                        <button
                          key={id}
                          type="button"
                          className={cn("cp-aud-chip", included[id] && "is-on")}
                          aria-pressed={included[id]}
                          onClick={() =>
                            setIncluded((current) => ({
                              ...current,
                              [id]: !current[id],
                            }))
                          }
                        >
                          {t(`dynamic.tags.${id}`)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="cp-aud-field">
                    <span id="campaigns-operator-label">{t("dynamic.operatorLabel")}</span>
                    <div
                      className="cp-aud-seg"
                      role="radiogroup"
                      aria-labelledby="campaigns-operator-label"
                    >
                      {OPERATORS.map((id) => (
                        <button
                          key={id}
                          type="button"
                          role="radio"
                          className={cn(operator === id && "is-on")}
                          aria-checked={operator === id}
                          onClick={() => setOperator(id)}
                        >
                          {t(`dynamic.operators.${id}`)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="cp-aud-field">
                    <span>{t("dynamic.excludeLabel")}</span>
                    <div className="cp-aud-chips">
                      <button
                        type="button"
                        className={cn("cp-aud-chip is-exclude", excluded && "is-on")}
                        aria-pressed={excluded}
                        onClick={() => setExcluded((value) => !value)}
                      >
                        {t("dynamic.tags.cancel")}
                      </button>
                    </div>
                  </div>
                </>
              ) : null}

              {mode === "import" ? (
                <>
                  <div className="cp-aud-panel__head">
                    <div>
                      <strong>{t("import.panelTitle")}</strong>
                      <p>{t("import.panelHint")}</p>
                    </div>
                    <Badge variant="success-light" radius="full">
                      {t("import.badge")}
                    </Badge>
                  </div>

                  <button
                    type="button"
                    className={cn("cp-aud-drop", imported && "is-on")}
                    aria-pressed={imported}
                    onClick={() => setImported((value) => !value)}
                  >
                    <UploadIcon aria-hidden="true" />
                    <strong>{imported ? t("import.fileName") : t("import.dropTitle")}</strong>
                    <span>{imported ? t("import.fileMeta") : t("import.dropHint")}</span>
                  </button>

                  {imported ? (
                    <ul className="cp-aud-import-rows">
                      {IMPORT_ROWS.map((id) => (
                        <li key={id}>
                          <span>{t(`import.rows.${id}.name`)}</span>
                          <span>{t(`import.rows.${id}.channel`)}</span>
                        </li>
                      ))}
                      <li className="is-more">{t("import.more", { count: format.format(317) })}</li>
                    </ul>
                  ) : null}
                </>
              ) : null}
            </div>

            <div className="cp-aud-foot">
              <div>
                <strong className="tabular-nums">{estimateLabel}</strong>
                <p>
                  {mode === "dynamic" && hasDynamicRule
                    ? t("dynamic.ruleHint")
                    : mode === "static"
                      ? t("static.ruleHint")
                      : imported
                        ? t("import.ruleHint")
                        : t("footerHint")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
