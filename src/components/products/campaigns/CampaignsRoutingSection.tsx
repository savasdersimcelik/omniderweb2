"use client";

import { useState } from "react";
import { RouteIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./campaigns-sections.css";

const OPTIONS = ["channel", "bot", "department", "agent", "public"] as const;
type OptionId = (typeof OPTIONS)[number];

export function CampaignsRoutingSection() {
  const t = useTranslations("CampaignsProductPage.routing");
  const [option, setOption] = useState<OptionId>("department");

  return (
    <section id="campaigns-routing" className="cp-section border-t border-line" aria-labelledby="campaigns-routing-title">
      <Container className="section">
        <div className="cp-split">
          <header className="section-intro cp-copy">
            <p className="wa-section-label">
              <RouteIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="campaigns-routing-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="cp-widget cp-board">
            <div className="cp-choices" role="radiogroup" aria-label={t("optionsLabel")}>
              {OPTIONS.map((id) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  className={cn("cp-choice", option === id && "is-on")}
                  aria-checked={option === id}
                  onClick={() => setOption(id)}
                >
                  <strong>{t(`options.${id}`)}</strong>
                  <span>{t(`hints.${id}`)}</span>
                </button>
              ))}
            </div>
            <p className="cp-detail">{t(`details.${option}`)}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
