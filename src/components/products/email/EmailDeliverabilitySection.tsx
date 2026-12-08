"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon, ShieldCheckIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

import "./email-deliverability.css";

const RECORDS = ["dkim", "spf", "mailfrom", "dmarc"] as const;

export function EmailDeliverabilitySection() {
  const t = useTranslations("EmailProductPage.deliverability");
  const [copied, setCopied] = useState<string | null>(null);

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
        <header className="section-intro ep-deliver__header">
          <div>
            <p className="wa-section-label">
              <ShieldCheckIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2
              id="email-deliverability-title"
              className="heading-section ep-deliver__title mt-3"
            >
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="ep-deliver__board-wrap motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none">
          <Card className="ep-deliver__board">
            <CardHeader className="ep-deliver__board-head border-b">
              <div className="min-w-0">
                <p className="ep-deliver__kicker">{t("widget.kicker")}</p>
                <CardTitle className="ep-deliver__board-title tracking-tight">
                  {t("domain")}
                </CardTitle>
                <p className="ep-deliver__meta mt-0.5">{t("widget.ready")}</p>
              </div>
              <Badge variant="success-light" radius="full" className="ep-deliver__live">
                <span className="ep-deliver__live-dot" aria-hidden="true" />
                {t("widget.live")}
              </Badge>
            </CardHeader>

            <CardContent className="ep-deliver__board-body">
              <ul className="ep-deliver__records">
                {RECORDS.map((id) => {
                  const host = t(`dns.${id}.host`);
                  return (
                    <li key={id} className="ep-deliver__record">
                      <div className="min-w-0">
                        <p className="ep-deliver__kicker">{t(`dns.${id}.name`)}</p>
                        <p className="ep-deliver__host">{host}</p>
                        <p className="ep-deliver__meta">{t(`dns.${id}.value`)}</p>
                      </div>
                      <div className="ep-deliver__record-side">
                        <Badge variant="success-light" radius="full">
                          <CheckIcon aria-hidden="true" />
                          {t("verified")}
                        </Badge>
                        <button
                          type="button"
                          className={cn(
                            "ep-deliver__copy",
                            copied === id && "is-copied",
                          )}
                          aria-label={
                            copied === id
                              ? t("copied")
                              : t("copy", { name: t(`dns.${id}.name`) })
                          }
                          onClick={() => copyRecord(id, host)}
                        >
                          {copied === id ? (
                            <CheckIcon aria-hidden="true" />
                          ) : (
                            <CopyIcon aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </CardContent>
          </Card>
        </div>

        <p className="sr-only" aria-live="polite">
          {copied ? t("copied") : null}
        </p>

        <article className="ep-deliver__point">
          <ShieldCheckIcon aria-hidden="true" />
          <div className="min-w-0">
            <h3>{t("points.dns.title")}</h3>
            <p>{t("points.dns.body")}</p>
          </div>
        </article>
      </Container>
    </section>
  );
}
