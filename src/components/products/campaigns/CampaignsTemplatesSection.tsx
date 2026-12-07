"use client";

import { useState } from "react";
import { FileTextIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./campaigns-sections.css";

const TABS = ["whatsapp", "email"] as const;
type TabId = (typeof TABS)[number];

function Token({ value, filled }: { value: string; filled: boolean }) {
  return <span className={cn(!filled && "cp-token")}>{value}</span>;
}

export function CampaignsTemplatesSection() {
  const t = useTranslations("CampaignsProductPage.templates");
  const [tab, setTab] = useState<TabId>("whatsapp");
  const [filled, setFilled] = useState(true);
  const name = filled ? t("sampleName") : t("varName");
  const code = filled ? t("sampleCode") : t("varCode");

  return (
    <section id="campaigns-templates" className="cp-section border-t border-line" aria-labelledby="campaigns-templates-title">
      <Container className="section">
        <div className="cp-split cp-split--widget-lead">
          <header className="section-intro cp-copy">
            <p className="wa-section-label">
              <FileTextIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="campaigns-templates-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="cp-widget cp-board">
            <div className="cp-tabs" role="tablist" aria-label={t("tabsLabel")}>
              {TABS.map((id) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  className={cn(tab === id && "is-on")}
                  aria-selected={tab === id}
                  onClick={() => setTab(id)}
                >
                  {t(`tabs.${id}`)}
                </button>
              ))}
            </div>

            {tab === "whatsapp" ? (
              <article className="cp-preview" aria-label={t("previewLabel")}>
                <span>{t("tabs.whatsapp")}</span>
                <p>
                  {t.rich("waBody", {
                    name: () => <Token key="name" value={name} filled={filled} />,
                    code: () => <Token key="code" value={code} filled={filled} />,
                  })}
                </p>
              </article>
            ) : (
              <article className="cp-preview" aria-label={t("previewLabel")}>
                <span>{t("subjectLabel")}</span>
                <strong>
                  {t.rich("emailSubject", {
                    name: () => <Token key="name" value={name} filled={filled} />,
                    code: () => <Token key="code" value={code} filled={filled} />,
                  })}
                </strong>
                <p>
                  {t.rich("emailBody", {
                    name: () => <Token key="name" value={name} filled={filled} />,
                    code: () => <Token key="code" value={code} filled={filled} />,
                  })}
                </p>
                <small>{t("attachment")}</small>
              </article>
            )}

            <button
              type="button"
              className={cn("cp-chip", filled && "is-on")}
              aria-pressed={filled}
              onClick={() => setFilled((value) => !value)}
            >
              {filled ? t("showTokens") : t("fillValues")}
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
