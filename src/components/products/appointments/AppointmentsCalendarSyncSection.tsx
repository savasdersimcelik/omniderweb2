"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeftRightIcon,
  CalendarDaysIcon,
  CalendarSyncIcon,
  MessageSquareIcon,
  RefreshCwIcon,
  ShieldCheckIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { IconTile } from "@/components/reui/icon-tile";
import { cn } from "@/lib/utils";

import "./appointments-sections.css";
import "./appointments-calendar-sync.css";

const POINTS = [
  { id: "out", Icon: MessageSquareIcon, tone: "out" },
  { id: "in", Icon: RefreshCwIcon, tone: "in" },
  { id: "safe", Icon: ShieldCheckIcon, tone: "safe" },
] as const;

export function AppointmentsCalendarSyncSection() {
  const t = useTranslations("AppointmentsProductPage.sync");
  const [outbound, setOutbound] = useState(true);
  const [inbound, setInbound] = useState(false);
  const [synced, setSynced] = useState(false);
  const [pulse, setPulse] = useState(0);

  const active = outbound || inbound;

  useEffect(() => {
    if (!active) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    const timer = window.setInterval(() => setPulse((value) => value + 1), 2200);
    return () => window.clearInterval(timer);
  }, [active]);

  const touch = () => setSynced(true);

  return (
    <section
      id="appointments-sync"
      className="ap-section ap-section--sync border-t border-line"
      aria-labelledby="appointments-sync-title"
    >
      <Container className="section">
        <div className="ap-csync motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none">
          <div className="ap-csync__layout">
            <div className="ap-csync__side">
              <header className="section-intro ap-csync__intro">
                <p className="wa-section-label">
                  <CalendarSyncIcon aria-hidden="true" />
                  {t("eyebrow")}
                </p>
                <h2 id="appointments-sync-title" className="heading-section">
                  {t("title")}
                </h2>
                <p className="text-body text-pretty">{t("subtitle")}</p>
              </header>

              <ul className="ap-csync__points">
                {POINTS.map(({ id, Icon, tone }) => (
                  <li key={id} className="ap-csync__point">
                    <IconTile
                      variant="soft"
                      size="default"
                      aria-hidden="true"
                      className={cn("ap-csync__tile", `is-${tone}`)}
                    >
                      <Icon />
                    </IconTile>
                    <div className="min-w-0">
                      <h3 className="ap-csync__point-title">{t(`points.${id}.title`)}</h3>
                      <p className="ap-csync__point-body text-pretty">{t(`points.${id}.body`)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={cn("ap-csync__hub ap-visual-frame", active ? "is-live" : "is-paused")}
              aria-label={t("hubLabel")}
              aria-live="polite"
            >
              <div className="ap-csync__toolbar">
                <div className="ap-csync__brand">
                  <IconTile
                    variant="soft"
                    size="lg"
                    aria-hidden="true"
                    className="ap-csync__tile is-hub"
                  >
                    <ArrowLeftRightIcon />
                  </IconTile>
                  <div className="min-w-0">
                    <p className="ap-csync__hub-title">{t("hubTitle")}</p>
                    <p className="ap-csync__hub-meta">{t("hubHint")}</p>
                  </div>
                </div>
                <Badge variant={active ? "success-light" : "warning-light"}>
                  {active ? t("activeShort") : t("pausedShort")}
                </Badge>
              </div>

              <div className="ap-csync__bridge" data-pulse={pulse % 2}>
                <article className="ap-csync__node is-chat">
                  <IconTile
                    variant="soft"
                    size="lg"
                    aria-hidden="true"
                    className="ap-csync__tile is-out"
                  >
                    <MessageSquareIcon />
                  </IconTile>
                  <div className="min-w-0">
                    <strong>{t("chatNode")}</strong>
                    <span>{t("chatNodeMeta")}</span>
                  </div>
                </article>

                <div className="ap-csync__pipes" aria-hidden="true">
                  <span className={cn("ap-csync__pipe is-out", outbound && "is-on")}>
                    <em />
                  </span>
                  <span className={cn("ap-csync__pipe is-in", inbound && "is-on")}>
                    <em />
                  </span>
                </div>

                <article className="ap-csync__node is-cal">
                  <IconTile
                    variant="soft"
                    size="lg"
                    aria-hidden="true"
                    className="ap-csync__tile is-in"
                  >
                    <CalendarDaysIcon />
                  </IconTile>
                  <div className="min-w-0">
                    <strong>{t("calNode")}</strong>
                    <span>{t("calNodeMeta")}</span>
                  </div>
                </article>
              </div>

              <div className="ap-csync__switches">
                <button
                  type="button"
                  className="ap-csync__switch"
                  role="switch"
                  aria-checked={outbound}
                  onClick={() => {
                    setOutbound((value) => !value);
                    touch();
                  }}
                >
                  <span className="ap-csync__switch-copy">
                    <strong>{t("outbound")}</strong>
                    <span>{t("outboundBody")}</span>
                  </span>
                  <i aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="ap-csync__switch"
                  role="switch"
                  aria-checked={inbound}
                  onClick={() => {
                    setInbound((value) => !value);
                    touch();
                  }}
                >
                  <span className="ap-csync__switch-copy">
                    <strong>{t("inbound")}</strong>
                    <span>{t("inboundBody")}</span>
                  </span>
                  <i aria-hidden="true" />
                </button>
              </div>

              <div className="ap-csync__footer">
                <p className="ap-csync__time">
                  <span>{t("lastSync")}</span>
                  <strong>{synced ? t("justNow") : t("minutesAgo")}</strong>
                </p>
                <p className="ap-csync__note text-pretty">
                  {active ? t("active") : t("paused")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
