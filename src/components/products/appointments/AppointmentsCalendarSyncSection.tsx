"use client";

import { useState } from "react";
import { CalendarSyncIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";

import "./appointments-sections.css";

export function AppointmentsCalendarSyncSection() {
  const t = useTranslations("AppointmentsProductPage.sync");
  const [outbound, setOutbound] = useState(true);
  const [inbound, setInbound] = useState(false);
  const [synced, setSynced] = useState(false);

  const mark = () => setSynced(true);

  return (
    <section id="appointments-sync" className="ap-section border-t border-line" aria-labelledby="appointments-sync-title">
      <Container className="section">
        <div className="ap-split">
          <header className="section-intro ap-copy">
            <p className="wa-section-label">
              <CalendarSyncIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="appointments-sync-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="ap-widget ap-board ap-sync">
            <button
              type="button"
              className="ap-switch"
              role="switch"
              aria-checked={outbound}
              onClick={() => {
                setOutbound((value) => !value);
                mark();
              }}
            >
              <span className="ap-switch__copy">
                <strong>{t("outbound")}</strong>
                <span>{t("outboundBody")}</span>
              </span>
              <i aria-hidden="true" />
            </button>
            <button
              type="button"
              className="ap-switch"
              role="switch"
              aria-checked={inbound}
              onClick={() => {
                setInbound((value) => !value);
                mark();
              }}
            >
              <span className="ap-switch__copy">
                <strong>{t("inbound")}</strong>
                <span>{t("inboundBody")}</span>
              </span>
              <i aria-hidden="true" />
            </button>
            <p className="ap-sync__time">
              <span>{t("lastSync")}</span>
              <strong>{synced ? t("justNow") : t("minutesAgo")}</strong>
            </p>
            <p className={outbound || inbound ? "ap-note is-ok" : "ap-note"}>
              {outbound || inbound ? t("active") : t("paused")}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
