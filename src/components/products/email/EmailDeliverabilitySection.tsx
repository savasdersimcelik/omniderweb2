"use client";

import { useEffect, useState } from "react";
import {
  CheckIcon,
  CopyIcon,
  KeyRoundIcon,
  MailIcon,
  ShieldCheckIcon,
  ShieldIcon,
  SparklesIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { IconTile } from "@/components/reui/icon-tile";
import { cn } from "@/lib/utils";

import "./email-deliverability.css";

const RECORDS = [
  { id: "dkim", Icon: KeyRoundIcon, type: "TXT" },
  { id: "spf", Icon: ShieldIcon, type: "TXT" },
  { id: "mailfrom", Icon: MailIcon, type: "MX" },
  { id: "dmarc", Icon: ShieldCheckIcon, type: "TXT" },
] as const;

const POINTS = [
  { id: "dns", Icon: KeyRoundIcon, badge: "info-light" as const },
  { id: "verify", Icon: ShieldCheckIcon, badge: "success-light" as const },
  { id: "ready", Icon: SparklesIcon, badge: "primary-light" as const },
] as const;

export function EmailDeliverabilitySection() {
  const t = useTranslations("EmailProductPage.deliverability");
  const [copied, setCopied] = useState<string | null>(null);
  const verifiedCount = RECORDS.length;

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(null), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  async function copyRecord(id: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
    } catch {
      setCopied(null);
    }
  }

  return (
    <section
      id="email-deliverability"
      className="ep-deliver border-t border-line"
      aria-labelledby="email-deliverability-title"
    >
      <Container className="section">
        <div className="ep-deliver__stage motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none">
          <div className="ep-deliver__copy">
            <header className="section-intro ep-deliver__header">
              <p className="wa-section-label">
                <ShieldCheckIcon aria-hidden="true" />
                {t("eyebrow")}
              </p>
              <h2
                id="email-deliverability-title"
                className="heading-section mt-3 text-balance"
              >
                {t("title")}
              </h2>
              <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>
            </header>

            <ul className="ep-deliver__points">
              {POINTS.map(({ id, Icon, badge }) => (
                <li key={id} className="ep-deliver__point">
                  <IconTile
                    variant="soft"
                    size="default"
                    aria-hidden="true"
                    className="ep-deliver__point-tile"
                  >
                    <Icon />
                  </IconTile>
                  <div className="min-w-0">
                    <div className="ep-deliver__point-top">
                      <h3 className="ep-deliver__point-title tracking-tight">
                        {t(`points.${id}.title`)}
                      </h3>
                      <Badge variant={badge} radius="full">
                        {t(`points.${id}.badge`)}
                      </Badge>
                    </div>
                    <p className="ep-deliver__point-body">
                      {t(`points.${id}.body`)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <aside
            className="ep-deliver__widget"
            aria-label={t("widget.kicker")}
          >
            <div className="ep-deliver__widget-bar">
              <div className="min-w-0">
                <p className="ep-deliver__kicker">{t("widget.kicker")}</p>
                <p className="ep-deliver__domain">{t("domain")}</p>
              </div>
              <Badge
                variant="success-light"
                radius="full"
                className="ep-deliver__live"
              >
                <span className="ep-deliver__live-dot" aria-hidden="true" />
                {t("widget.live")}
              </Badge>
            </div>

            <div className="ep-deliver__progress">
              <div className="ep-deliver__progress-row">
                <p className="ep-deliver__progress-label">{t("widget.ready")}</p>
                <p className="ep-deliver__progress-count tabular-nums">
                  {t("progress", {
                    current: verifiedCount,
                    total: RECORDS.length,
                  })}
                </p>
              </div>
              <div
                className="ep-deliver__progress-track"
                role="progressbar"
                aria-valuenow={verifiedCount}
                aria-valuemin={0}
                aria-valuemax={RECORDS.length}
                aria-label={t("progress", {
                  current: verifiedCount,
                  total: RECORDS.length,
                })}
              >
                <span
                  className="ep-deliver__progress-fill"
                  style={{
                    width: `${(verifiedCount / RECORDS.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            <ul className="ep-deliver__records">
              {RECORDS.map(({ id, Icon, type }) => {
                const host = t(`dns.${id}.host`);
                const isCopied = copied === id;
                return (
                  <li key={id} className="ep-deliver__record">
                    <span className="ep-deliver__check" aria-hidden="true">
                      <CheckIcon className="size-3.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="ep-deliver__record-top">
                        <p className="ep-deliver__record-name">
                          <Icon
                            className="size-3.5 ep-deliver__record-icon"
                            aria-hidden="true"
                          />
                          {t(`dns.${id}.name`)}
                        </p>
                        <Badge variant="secondary" radius="full">
                          {type}
                        </Badge>
                      </div>
                      <p className="ep-deliver__host">{host}</p>
                      <p className="ep-deliver__meta">{t(`dns.${id}.value`)}</p>
                    </div>
                    <button
                      type="button"
                      className={cn(
                        "ep-deliver__copy-btn",
                        isCopied && "is-copied",
                      )}
                      aria-label={
                        isCopied
                          ? t("copied")
                          : t("copy", { name: t(`dns.${id}.name`) })
                      }
                      onClick={() => copyRecord(id, host)}
                    >
                      {isCopied ? (
                        <CheckIcon aria-hidden="true" />
                      ) : (
                        <CopyIcon aria-hidden="true" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>

        <p className="sr-only" aria-live="polite">
          {copied ? t("copied") : null}
        </p>
      </Container>
    </section>
  );
}
