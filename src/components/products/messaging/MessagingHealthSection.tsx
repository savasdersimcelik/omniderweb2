import { GaugeIcon, ShieldCheckIcon, TimerIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";

import "./messaging-panels.css";

const CARDS = [
  { id: "window", Icon: TimerIcon },
  { id: "quality", Icon: GaugeIcon },
  { id: "delivery", Icon: ShieldCheckIcon },
] as const;

export async function MessagingHealthSection() {
  const t = await getTranslations("MessagingProductPage.health");

  return (
    <section
      id="messaging-health"
      className="mp-panel border-t border-line"
      aria-labelledby="messaging-health-title"
    >
      <Container className="section">
        <header className="section-intro mp-panel__header">
          <div>
            <p className="wa-section-label">
              <ShieldCheckIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="messaging-health-title" className="heading-section mp-panel__title mt-3">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <ul className="mp-health">
          {CARDS.map(({ id, Icon }) => (
            <li key={id} className="mp-health__card" data-card={id}>
              <div className="mp-health__mesh" aria-hidden="true" />
              <header className="mp-health__header">
                <div className="mp-health__heading">
                  <Icon aria-hidden="true" />
                  <h3>{t(`${id}.label`)}</h3>
                </div>
                <p>
                  {id === "window" ? t("window.alert") : null}
                  {id === "quality" ? t("quality.meta") : null}
                  {id === "delivery" ? t("delivery.meta") : null}
                </p>
              </header>

              <div className="mp-health__preview">
                <div className="mp-health__frame">
                  <div className="mp-health__sheet">
                    <p className="mp-health__caption">
                      <Icon aria-hidden="true" />
                      {t(`${id}.label`)}
                    </p>
                    <p className="mp-health__value">
                      {id === "window" ? t("window.value") : null}
                      {id === "quality" ? t("quality.value") : null}
                      {id === "delivery" ? t("delivery.whatsapp") : null}
                    </p>
                    {id === "window" ? (
                      <>
                        <div
                          className="mp-health__meter"
                          role="progressbar"
                          aria-valuenow={78}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={t("window.label")}
                        >
                          <span />
                        </div>
                        <p className="mp-health__note">{t("window.meta")}</p>
                      </>
                    ) : null}
                    {id === "quality" ? (
                      <p className="mp-health__note">{t("quality.tier")}</p>
                    ) : null}
                    {id === "delivery" ? (
                      <p className="mp-health__note">{t("delivery.sms")}</p>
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
