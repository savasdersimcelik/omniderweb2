"use client";

import {
  GaugeIcon,
  ShieldEllipsisIcon,
  TimerResetIcon,
  UnplugIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { IconTile } from "@/components/reui/icon-tile";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

import "./email-reputation.css";

const GUARDS = [
  {
    id: "pool",
    Icon: ShieldEllipsisIcon,
    tone: "ok" as const,
    meter: null,
    spark: [36, 42, 40, 48, 52, 55, 58],
  },
  {
    id: "rate",
    Icon: TimerResetIcon,
    tone: "accent" as const,
    meter: 42,
    spark: [18, 22, 28, 30, 34, 38, 42],
  },
  {
    id: "bounce",
    Icon: GaugeIcon,
    tone: "ok" as const,
    meter: null,
    spark: [48, 44, 40, 36, 32, 28, 24],
  },
  {
    id: "complaint",
    Icon: UnplugIcon,
    tone: "ok" as const,
    meter: null,
    spark: [20, 18, 16, 15, 14, 12, 10],
  },
] as const;

const POINTS = [
  {
    id: "tenant",
    Icon: ShieldEllipsisIcon,
    badge: "success-light" as const,
  },
  {
    id: "rate",
    Icon: TimerResetIcon,
    badge: "primary-light" as const,
  },
  {
    id: "loop",
    Icon: UnplugIcon,
    badge: "info-light" as const,
  },
] as const;

function SparkBars({ values }: { values: ReadonlyArray<number> }) {
  const max = Math.max(...values, 1);
  return (
    <span className="ep-rep__spark" aria-hidden="true">
      {values.map((point, index) => (
        <span
          key={index}
          className={cn(
            "ep-rep__spark-bar",
            index === values.length - 1 && "is-current",
          )}
          style={{
            height: `${Math.max(18, Math.round((point / max) * 100))}%`,
            animationDelay: `${Math.min(index, 5) * 50}ms`,
          }}
        />
      ))}
    </span>
  );
}

export function EmailReputationSection() {
  const t = useTranslations("EmailProductPage.reputation");

  return (
    <section
      id="email-reputation"
      className="ep-rep border-t border-line"
      aria-labelledby="email-reputation-title"
    >
      <Container className="section">
        <header className="section-intro ep-rep__header">
          <div>
            <p className="wa-section-label">
              <GaugeIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2
              id="email-reputation-title"
              className="heading-section ep-rep__title mt-3"
            >
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="ep-rep__stage motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none">
          <article className="ep-rep__card ep-rep__card--summary" data-card="health">
            <div className="ep-rep__field">
              <p className="ep-rep__caption">
                <GaugeIcon aria-hidden="true" />
                {t("widget.kicker")}
              </p>
              <Badge variant="success-light" radius="full" className="ep-rep__live">
                <span className="ep-rep__live-dot" aria-hidden="true" />
                {t("widget.live")}
              </Badge>
              <p className="ep-rep__hero-label">{t("widget.healthLabel")}</p>
              <p className="ep-rep__hero-value tabular-nums">
                {t("widget.healthValue")}
              </p>
            </div>
            <div className="ep-rep__sheet">
              <div className="ep-rep__sheet-top">
                <h3 className="ep-rep__sheet-title tracking-tight">
                  {t("widget.title")}
                </h3>
                <p className="ep-rep__sheet-body">{t("widget.body")}</p>
              </div>
              <p className="ep-rep__sheet-note">{t("widget.healthMeta")}</p>
            </div>
          </article>

          <ul className="ep-rep__guards">
            {GUARDS.map(({ id, Icon, tone, meter, spark }) => (
              <li key={id}>
                <article
                  className={cn("ep-rep__card ep-rep__card--guard", `is-${tone}`)}
                  data-card={id}
                >
                  <div className="ep-rep__field ep-rep__field--compact">
                    <p className="ep-rep__caption">
                      <Icon aria-hidden="true" />
                      {t(`guards.${id}.label`)}
                    </p>
                    <Badge
                      variant={tone === "ok" ? "success-light" : "primary-light"}
                      radius="full"
                      className="ep-rep__chip"
                    >
                      {t(`guards.${id}.badge`)}
                    </Badge>
                    <div className="ep-rep__metric-row">
                      <p className="ep-rep__metric-value tabular-nums">
                        {t(`guards.${id}.value`)}
                      </p>
                      <SparkBars values={spark} />
                    </div>
                  </div>
                  <div className="ep-rep__sheet">
                    <p className="ep-rep__sheet-note">{t(`guards.${id}.meta`)}</p>
                    {meter != null ? (
                      <div
                        className="ep-rep__meter"
                        role="progressbar"
                        aria-valuenow={meter}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={t("guards.rate.label")}
                      >
                        <span style={{ width: `${meter}%` }} />
                      </div>
                    ) : null}
                    <p className="ep-rep__sheet-meta">{t(`guards.${id}.footer`)}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>

        <ul className="ep-rep__points">
          {POINTS.map(({ id, Icon, badge }) => (
            <li key={id}>
              <Card className="ep-rep__point overflow-visible">
                <CardHeader className="ep-rep__point-head">
                  <IconTile
                    variant="soft"
                    size="lg"
                    aria-hidden="true"
                    className="ep-rep__point-tile"
                  >
                    <Icon />
                  </IconTile>
                  <Badge variant={badge} radius="full">
                    {t(`points.${id}.badge`)}
                  </Badge>
                </CardHeader>
                <CardContent className="ep-rep__point-body">
                  <CardTitle className="ep-rep__point-title tracking-tight">
                    {t(`points.${id}.title`)}
                  </CardTitle>
                  <CardDescription className="ep-rep__point-copy">
                    {t(`points.${id}.body`)}
                  </CardDescription>
                </CardContent>
                <CardFooter className="ep-rep__point-foot">
                  <span>{t(`points.${id}.footer`)}</span>
                </CardFooter>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
