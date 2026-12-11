import {
  GaugeIcon,
  ShieldEllipsisIcon,
  TimerResetIcon,
  UnplugIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";

import "./email-reputation.css";

const CARDS = [
  { id: "tenant", Icon: ShieldEllipsisIcon, badge: "success-light" as const },
  { id: "rate", Icon: TimerResetIcon, badge: "primary-light" as const },
  { id: "loop", Icon: UnplugIcon, badge: "info-light" as const },
] as const;

export async function EmailReputationSection() {
  const t = await getTranslations("EmailProductPage.reputation");

  return (
    <section
      id="email-reputation"
      className="ep-rep border-t border-line"
      aria-labelledby="email-reputation-title"
    >
      <Container className="section">
        <header className="section-intro ep-rep__intro">
          <div>
            <p className="wa-section-label">
              <GaugeIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2
              id="email-reputation-title"
              className="heading-section mt-3 text-balance"
            >
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <ul className="ep-rep__grid">
          {CARDS.map(({ id, Icon, badge }) => (
            <li key={id} className="ep-rep__card" data-card={id}>
              <div className="ep-rep__mesh" aria-hidden="true" />
              <header className="ep-rep__header">
                <div className="ep-rep__heading">
                  <Icon aria-hidden="true" />
                  <h3>{t(`points.${id}.title`)}</h3>
                </div>
                <p>{t(`points.${id}.body`)}</p>
              </header>

              <div className="ep-rep__preview">
                <div className="ep-rep__frame">
                  <div className="ep-rep__sheet">
                    <div className="ep-rep__sheet-top">
                      <p className="ep-rep__caption">
                        <Icon aria-hidden="true" />
                        {t(`points.${id}.badge`)}
                      </p>
                      <Badge variant={badge} radius="full">
                        {id === "tenant"
                          ? t("guards.pool.badge")
                          : id === "rate"
                            ? t("guards.rate.badge")
                            : t("widget.live")}
                      </Badge>
                    </div>

                    {id === "tenant" ? (
                      <>
                        <p className="ep-rep__value tabular-nums">
                          {t("widget.healthValue")}
                        </p>
                        <p className="ep-rep__note">{t("widget.healthLabel")}</p>
                        <p className="ep-rep__meta">
                          <strong>{t("guards.pool.value")}</strong>
                          <span>{t("guards.pool.meta")}</span>
                        </p>
                      </>
                    ) : null}

                    {id === "rate" ? (
                      <>
                        <p className="ep-rep__value tabular-nums">
                          {t("guards.rate.value")}
                        </p>
                        <div
                          className="ep-rep__meter"
                          role="progressbar"
                          aria-valuenow={42}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={t("guards.rate.label")}
                        >
                          <span />
                        </div>
                        <p className="ep-rep__meta">
                          <strong>{t("guards.rate.meta")}</strong>
                          <span>{t("guards.rate.footer")}</span>
                        </p>
                      </>
                    ) : null}

                    {id === "loop" ? (
                      <>
                        <div className="ep-rep__stats">
                          <div>
                            <span>{t("guards.bounce.label")}</span>
                            <strong className="tabular-nums">
                              {t("guards.bounce.value")}
                            </strong>
                          </div>
                          <div>
                            <span>{t("guards.complaint.label")}</span>
                            <strong className="tabular-nums">
                              {t("guards.complaint.value")}
                            </strong>
                          </div>
                        </div>
                        <p className="ep-rep__meta">
                          <strong>{t("guards.bounce.meta")}</strong>
                          <span>{t("points.loop.footer")}</span>
                        </p>
                      </>
                    ) : null}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
