"use client";

import { useState } from "react";
import {
  ArrowRightIcon,
  CheckCircle2Icon,
  ForwardIcon,
  GlobeIcon,
  KeyRoundIcon,
  LockIcon,
  MailCheckIcon,
  ShieldCheckIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";
import "./dns-trust-theme.css";

type TrustMode = "dns" | "forwarding";

const DNS_ROWS = ["dkim", "spf", "mx"] as const;
const POINTS = [
  { key: "dkim" as const, Icon: KeyRoundIcon },
  { key: "mailFrom" as const, Icon: ShieldCheckIcon },
  { key: "inbound" as const, Icon: MailCheckIcon },
  { key: "loopGuard" as const, Icon: LockIcon },
] as const;

/**
 * Interactive DNS verification & hybrid inbound forwarding showcase for the Email platform page.
 */
export function DnsTrustSection() {
  const t = useTranslations("PlatformEmail.dnsTrust");
  const [mode, setMode] = useState<TrustMode>("dns");

  return (
    <section
      id="dns-trust"
      className="em-dns border-t border-line"
      aria-labelledby="em-dns-title"
    >
      <Container className="section">
        <header className="section-intro em-dns__intro">
          <div>
            <p className="wa-section-label">
              <ShieldCheckIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="em-dns-title" className="heading-section mt-3 text-balance">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="em-dns__board">
          <div className="em-dns__topbar">
            <div
              className="em-dns__tabs"
              role="tablist"
              aria-label={t("tabsLabel")}
            >
              {(["dns", "forwarding"] as const).map((key) => {
                const Icon = key === "dns" ? GlobeIcon : ForwardIcon;
                const active = mode === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={cn("em-dns__tab", active && "is-on")}
                    onClick={() => setMode(key)}
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span>{t(`tabs.${key}`)}</span>
                  </button>
                );
              })}
            </div>
            <span className="em-dns__verified">
              <CheckCircle2Icon size={14} aria-hidden="true" />
              {t(`badge.${mode}`)}
            </span>
          </div>

          <div className="em-dns__grid">
            <div className="em-dns__dark">
              <p className="em-dns__dark-kicker">{t(`visual.${mode}.kicker`)}</p>
              <h3 className="em-dns__dark-title">
                {t(`visual.${mode}.title`)}
              </h3>
              <p className="em-dns__dark-body">{t(`visual.${mode}.body`)}</p>

              {mode === "dns" ? (
                <div className="em-dns__domain-card">
                  <span>{t("visual.dns.domainLabel")}</span>
                  <strong>{t("visual.dns.domainValue")}</strong>
                  <small>{t("visual.dns.readyText")}</small>
                </div>
              ) : (
                <div className="em-dns__flow">
                  <div className="em-dns__flow-node">
                    <small>{t("visual.forwarding.step1Label")}</small>
                    <strong>{t("visual.forwarding.step1Value")}</strong>
                  </div>
                  <ArrowRightIcon
                    size={16}
                    className="em-dns__flow-arrow"
                    aria-hidden="true"
                  />
                  <div className="em-dns__flow-node is-accent">
                    <small>{t("visual.forwarding.step2Label")}</small>
                    <strong>{t("visual.forwarding.step2Value")}</strong>
                  </div>
                  <ArrowRightIcon
                    size={16}
                    className="em-dns__flow-arrow"
                    aria-hidden="true"
                  />
                  <div className="em-dns__flow-node">
                    <small>{t("visual.forwarding.step3Label")}</small>
                    <strong>{t("visual.forwarding.step3Value")}</strong>
                  </div>
                </div>
              )}
            </div>

            <div className="em-dns__detail">
              {mode === "dns" ? (
                <div className="em-dns__records">
                  <div className="em-dns__records-head">
                    <h3>{t("records.heading")}</h3>
                    <span>{t("records.status")}</span>
                  </div>
                  <ul className="em-dns__record-list">
                    {DNS_ROWS.map((row) => (
                      <li key={row} className="em-dns__record-item">
                        <span className="em-dns__record-type">
                          {t(`records.rows.${row}.type`)}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="em-dns__record-host">
                            {t(`records.rows.${row}.host`)}
                          </p>
                          <p className="em-dns__record-val">
                            {t(`records.rows.${row}.value`)}
                          </p>
                        </div>
                        <span className="em-dns__record-ok">
                          <CheckCircle2Icon size={14} aria-hidden="true" />
                          {t("records.verified")}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="em-dns__forward-box">
                  <div className="em-dns__records-head">
                    <h3>{t("forwardingBox.heading")}</h3>
                    <span>{t("forwardingBox.status")}</span>
                  </div>
                  <dl className="em-dns__forward-meta">
                    <div>
                      <dt>{t("forwardingBox.fromLabel")}</dt>
                      <dd>{t("forwardingBox.fromValue")}</dd>
                    </div>
                    <div>
                      <dt>{t("forwardingBox.replyToLabel")}</dt>
                      <dd>{t("forwardingBox.replyToValue")}</dd>
                    </div>
                    <div>
                      <dt>{t("forwardingBox.targetLabel")}</dt>
                      <dd>{t("forwardingBox.targetValue")}</dd>
                    </div>
                    <div>
                      <dt>{t("forwardingBox.guardLabel")}</dt>
                      <dd>{t("forwardingBox.guardValue")}</dd>
                    </div>
                  </dl>
                  <p className="em-dns__forward-note">
                    {t("forwardingBox.note")}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <ul className="em-dns__points">
          {POINTS.map(({ key, Icon }) => (
            <li key={key}>
              <span className="em-dns__point-icon" aria-hidden="true">
                <Icon size={18} />
              </span>
              <h3>{t(`points.${key}.title`)}</h3>
              <p>{t(`points.${key}.body`)}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
