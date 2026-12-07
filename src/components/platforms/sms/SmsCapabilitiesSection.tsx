"use client";

import { useState } from "react";
import {
  ActivityIcon,
  CheckCheckIcon,
  LanguagesIcon,
  SendIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
  SparklesIcon,
  WalletIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";
import "./sms-capabilities-theme.css";

type CapScene = "campaign" | "dlr" | "compliance";

const SCENES = [
  { key: "campaign" as const, Icon: SendIcon },
  { key: "dlr" as const, Icon: ActivityIcon },
  { key: "compliance" as const, Icon: LanguagesIcon },
] as const;

const FEATURES = [
  { key: "headers" as const, Icon: WalletIcon },
  { key: "dlr" as const, Icon: CheckCheckIcon },
  { key: "test" as const, Icon: SparklesIcon },
  { key: "compliance" as const, Icon: ShieldCheckIcon },
] as const;

const DLR_STEPS = ["queued", "sent", "delivered"] as const;

/**
 * Interactive SMS phone preview, live DLR delivery status, and Turkish encoding/IYS showcase.
 */
export function SmsCapabilitiesSection() {
  const t = useTranslations("PlatformSms.capabilities");
  const [scene, setScene] = useState<CapScene>("campaign");

  return (
    <section
      id="sms-capabilities"
      className="sms-cap border-t border-line"
      aria-labelledby="sms-cap-title"
    >
      <Container className="section">
        <div className="sms-cap__layout">
          <div className="section-intro sms-cap__copy">
            <p className="wa-section-label">
              <SmartphoneIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="sms-cap-title" className="heading-section mt-3 text-balance">
              {t("title")}
            </h2>
            <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>

            <div className="sms-cap__features">
              {FEATURES.map(({ key, Icon }) => (
                <article key={key} className="sms-cap__feature">
                  <span className="sms-cap__feature-icon" aria-hidden="true">
                    <Icon size={16} />
                  </span>
                  <h3>{t(`features.${key}.title`)}</h3>
                  <p>{t(`features.${key}.body`)}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="sms-cap__stage">
            <article className="sms-cap__console" aria-label={t("consoleLabel")}>
              <header className="sms-cap__console-head">
                <div
                  className="sms-cap__tabs"
                  role="tablist"
                  aria-label={t("tabsLabel")}
                >
                  {SCENES.map(({ key, Icon }) => {
                    const active = scene === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={cn("sms-cap__tab", active && "is-on")}
                        onClick={() => setScene(key)}
                      >
                        <Icon size={14} aria-hidden="true" />
                        <span>{t(`tabs.${key}`)}</span>
                      </button>
                    );
                  })}
                </div>
              </header>

              <div className="sms-cap__split">
                <div className="sms-cap__phone" aria-hidden="true">
                  <div className="sms-cap__phone-notch" />
                  <div className="sms-cap__phone-top">
                    <span className="sms-cap__sender-avatar">M</span>
                    <div>
                      <strong>{t(`phone.${scene}.sender`)}</strong>
                      <small>{t(`phone.${scene}.meta`)}</small>
                    </div>
                  </div>
                  <div className="sms-cap__bubble">
                    <p>{t(`phone.${scene}.body`)}</p>
                    <span>{t(`phone.${scene}.time`)}</span>
                  </div>
                  <div className="sms-cap__phone-pill">
                    <CheckCheckIcon size={13} />
                    <span>{t(`phone.${scene}.pill`)}</span>
                  </div>
                </div>

                <div className="sms-cap__telemetry">
                  {scene === "campaign" ? (
                    <div className="sms-cap__panel">
                      <p className="sms-cap__panel-kicker">
                        {t("panels.campaign.kicker")}
                      </p>
                      <h3 className="sms-cap__panel-title">
                        {t("panels.campaign.title")}
                      </h3>
                      <dl className="sms-cap__kv">
                        <div>
                          <dt>{t("panels.campaign.headerLabel")}</dt>
                          <dd>{t("panels.campaign.headerValue")}</dd>
                        </div>
                        <div>
                          <dt>{t("panels.campaign.balanceLabel")}</dt>
                          <dd>{t("panels.campaign.balanceValue")}</dd>
                        </div>
                        <div>
                          <dt>{t("panels.campaign.testLabel")}</dt>
                          <dd>{t("panels.campaign.testValue")}</dd>
                        </div>
                      </dl>
                      <p className="sms-cap__panel-note">
                        {t("panels.campaign.note")}
                      </p>
                    </div>
                  ) : null}

                  {scene === "dlr" ? (
                    <div className="sms-cap__panel">
                      <p className="sms-cap__panel-kicker">
                        {t("panels.dlr.kicker")}
                      </p>
                      <h3 className="sms-cap__panel-title">
                        {t("panels.dlr.title")}
                      </h3>
                      <ol className="sms-cap__dlr-list">
                        {DLR_STEPS.map((step) => (
                          <li key={step} className="sms-cap__dlr-item">
                            <span className="sms-cap__dlr-dot" aria-hidden="true" />
                            <div className="min-w-0 flex-1">
                              <strong>{t(`panels.dlr.steps.${step}.title`)}</strong>
                              <small>{t(`panels.dlr.steps.${step}.body`)}</small>
                            </div>
                            <span className="sms-cap__dlr-time">
                              {t(`panels.dlr.steps.${step}.time`)}
                            </span>
                          </li>
                        ))}
                      </ol>
                      <p className="sms-cap__panel-note">
                        {t("panels.dlr.note")}
                      </p>
                    </div>
                  ) : null}

                  {scene === "compliance" ? (
                    <div className="sms-cap__panel">
                      <p className="sms-cap__panel-kicker">
                        {t("panels.compliance.kicker")}
                      </p>
                      <h3 className="sms-cap__panel-title">
                        {t("panels.compliance.title")}
                      </h3>
                      <dl className="sms-cap__kv">
                        <div>
                          <dt>{t("panels.compliance.encodingLabel")}</dt>
                          <dd>{t("panels.compliance.encodingValue")}</dd>
                        </div>
                        <div>
                          <dt>{t("panels.compliance.lengthLabel")}</dt>
                          <dd>{t("panels.compliance.lengthValue")}</dd>
                        </div>
                        <div>
                          <dt>{t("panels.compliance.iysLabel")}</dt>
                          <dd>{t("panels.compliance.iysValue")}</dd>
                        </div>
                      </dl>
                      <p className="sms-cap__panel-note">
                        {t("panels.compliance.note")}
                      </p>
                    </div>
                  ) : null}
                </div>
              </div>
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
}
