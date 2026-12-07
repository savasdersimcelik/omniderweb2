"use client";

import { useMemo, useState } from "react";
import { UsersIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./campaigns-sections.css";

const INCLUDE = ["vip", "active"] as const;
const OPERATORS = ["or", "and"] as const;

type IncludeId = (typeof INCLUDE)[number];
type OperatorId = (typeof OPERATORS)[number];

function countAudience(
  included: Record<IncludeId, boolean>,
  operator: OperatorId,
  excluded: boolean,
  imported: boolean,
) {
  let dynamic = 0;
  if (operator === "or") {
    if (included.vip && included.active) dynamic = 1480;
    else if (included.vip) dynamic = 620;
    else if (included.active) dynamic = 1040;
  } else if (included.vip && included.active) dynamic = 410;
  else if (included.vip) dynamic = 620;
  else if (included.active) dynamic = 1040;

  if (excluded && dynamic > 0) dynamic -= 180;
  return dynamic + (imported ? 320 : 0);
}

export function CampaignsAudienceSection() {
  const t = useTranslations("CampaignsProductPage.audience");
  const locale = useLocale();
  const [included, setIncluded] = useState<Record<IncludeId, boolean>>({
    vip: true,
    active: true,
  });
  const [operator, setOperator] = useState<OperatorId>("or");
  const [excluded, setExcluded] = useState(false);
  const [imported, setImported] = useState(false);

  const total = useMemo(
    () => countAudience(included, operator, excluded, imported),
    [included, operator, excluded, imported],
  );
  const formatted = new Intl.NumberFormat(locale === "tr" ? "tr-TR" : "en-US").format(total);
  const hasRule = included.vip || included.active || imported;

  return (
    <section id="campaigns-audience" className="cp-section border-t border-line" aria-labelledby="campaigns-audience-title">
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
          </header>

          <div className="cp-widget cp-board">
            <div className="cp-field">
              <span>{t("includeLabel")}</span>
              <div className="cp-row-actions">
                {INCLUDE.map((id) => (
                  <button
                    key={id}
                    type="button"
                    className={cn("cp-chip", included[id] && "is-on")}
                    aria-pressed={included[id]}
                    onClick={() => setIncluded((current) => ({ ...current, [id]: !current[id] }))}
                  >
                    {t(`tags.${id}`)}
                  </button>
                ))}
              </div>
            </div>

            <div className="cp-field">
              <span id="campaigns-operator-label">{t("operatorLabel")}</span>
              <div className="cp-row-actions" role="radiogroup" aria-labelledby="campaigns-operator-label">
                {OPERATORS.map((id) => (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    className={cn("cp-chip", operator === id && "is-on")}
                    aria-checked={operator === id}
                    onClick={() => setOperator(id)}
                  >
                    {t(`operators.${id}`)}
                  </button>
                ))}
              </div>
            </div>

            <div className="cp-field">
              <span>{t("excludeLabel")}</span>
              <div className="cp-row-actions">
                <button
                  type="button"
                  className={cn("cp-chip is-exclude", excluded && "is-on")}
                  aria-pressed={excluded}
                  onClick={() => setExcluded((value) => !value)}
                >
                  {t("tags.cancel")}
                </button>
              </div>
            </div>

            <div className="cp-estimate">
              <div>
                <strong>{t("estimate", { count: formatted })}</strong>
                <p>{hasRule ? t("ruleHint") : t("empty")}</p>
              </div>
              <button
                type="button"
                className={cn("cp-chip", imported && "is-on")}
                aria-pressed={imported}
                onClick={() => setImported((value) => !value)}
              >
                {t("import")}
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
