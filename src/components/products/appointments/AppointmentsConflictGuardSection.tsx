"use client";

import { useEffect, useState } from "react";
import { ShieldCheckIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";

import "./appointments-sections.css";

export function AppointmentsConflictGuardSection() {
  const t = useTranslations("AppointmentsProductPage.conflict");
  const [resolved, setResolved] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || resolved) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setTimeout(() => setResolved(true), media.matches ? 0 : 1200);
    return () => window.clearTimeout(timer);
  }, [paused, resolved]);

  return (
    <section id="appointments-conflict" className="ap-section border-t border-line" aria-labelledby="appointments-conflict-title">
      <Container className="section">
        <div
          className="ap-split"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <header className="section-intro ap-copy">
            <p className="wa-section-label">
              <ShieldCheckIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="appointments-conflict-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="ap-widget ap-board ap-race" aria-live="polite">
            <div className="ap-race__pair">
              <article className="ap-request">
                <header>
                  <img src="/icons/platforms/whatsapp.png" alt="" width={24} height={24} />
                  <strong>{t("whatsapp")}</strong>
                </header>
                <p>{t("request")}</p>
                <span className={resolved ? "ap-badge is-confirmed" : "ap-badge is-pending"}>
                  {resolved ? t("locked") : t("waiting")}
                </span>
              </article>
              <article className="ap-request">
                <header>
                  <img src="/icons/platforms/instagram.png" alt="" width={24} height={24} />
                  <strong>{t("instagram")}</strong>
                </header>
                <p>{t("request")}</p>
                <span className={resolved ? "ap-badge is-pending" : "ap-badge is-pending"}>
                  {resolved ? t("suggested") : t("waiting")}
                </span>
              </article>
            </div>
            <button type="button" className="ap-replay" onClick={() => setResolved(false)}>
              {t("replay")}
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
