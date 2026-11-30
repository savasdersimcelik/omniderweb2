"use client";

import { useEffect, useState } from "react";
import {
  BellIcon,
  MailIcon,
  MessageSquareIcon,
  SheetIcon,
  SmartphoneIcon,
  WebhookIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";
import "./notifications-theme.css";

export type NotificationsNamespace =
  | "PlatformWhatsAppBusiness"
  | "PlatformWhatsAppPersonal"
  | "PlatformInstagram"
  | "PlatformMessenger"
  | "PlatformLine"
  | "PlatformTelegram"
  | "PlatformWebchat"
  | "PlatformEmail"
  | "PlatformGmail"
  | "PlatformOutlook"
  | "PlatformSms";

const ACTIONS = [
  { key: "push" as const, Icon: BellIcon },
  { key: "whatsapp" as const, Icon: MessageSquareIcon },
  { key: "sms" as const, Icon: SmartphoneIcon },
  { key: "email" as const, Icon: MailIcon },
  { key: "webhook" as const, Icon: WebhookIcon },
  { key: "sheet" as const, Icon: SheetIcon },
] as const;

const CONFIG: Record<
  NotificationsNamespace,
  { titleId: string; events: readonly string[] }
> = {
  PlatformWhatsAppBusiness: {
    titleId: "wa-notify-title",
    events: ["message", "assigned", "comment", "missed"],
  },
  PlatformWhatsAppPersonal: {
    titleId: "wap-notify-title",
    events: ["message", "assigned", "comment", "missed"],
  },
  PlatformInstagram: {
    titleId: "ig-notify-title",
    events: ["message", "assigned", "comment", "missed"],
  },
  PlatformMessenger: {
    titleId: "ms-notify-title",
    events: ["message", "assigned", "comment", "missed"],
  },
  PlatformLine: {
    titleId: "ln-notify-title",
    events: ["message", "assigned", "comment", "missed"],
  },
  PlatformTelegram: {
    titleId: "tg-notify-title",
    events: ["message", "assigned", "comment", "missed"],
  },
  PlatformWebchat: {
    titleId: "wc-notify-title",
    events: ["message", "assigned", "comment", "missed"],
  },
  PlatformEmail: {
    titleId: "em-notify-title",
    events: ["message", "assigned", "reply", "bounce"],
  },
  PlatformGmail: {
    titleId: "gm-notify-title",
    events: ["message", "assigned", "reply", "bounce"],
  },
  PlatformOutlook: {
    titleId: "ol-notify-title",
    events: ["message", "assigned", "reply", "bounce"],
  },
  PlatformSms: {
    titleId: "sms-notify-title",
    events: ["message", "assigned", "delivered", "failed"],
  },
};

type NotificationsSectionProps = {
  namespace: NotificationsNamespace;
};

export function NotificationsSection({ namespace }: NotificationsSectionProps) {
  const t = useTranslations(`${namespace}.notifications`);
  const config = CONFIG[namespace];
  const [eventIndex, setEventIndex] = useState(0);
  const activeEvent = config.events[eventIndex] ?? config.events[0];

  useEffect(() => {
    const id = window.setInterval(() => {
      setEventIndex((prev) => (prev + 1) % config.events.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [config.events.length]);

  return (
    <section
      id="notifications"
      className="wa-notify border-t border-line"
      aria-labelledby={config.titleId}
    >
      <Container className="section">
        <div className="wa-notify__layout">
          <div className="wa-notify__copy">
            <p className="wa-section-label">
              <BellIcon />
              {t("eyebrow")}
            </p>
            <h2
              id={config.titleId}
              className="heading-section mt-3 text-balance"
            >
              {t("title")}
            </h2>
            <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>

            <ul className="wa-notify__points">
              {(["rules", "channels", "filters", "delivery"] as const).map(
                (key) => (
                  <li key={key}>
                    <strong>{t(`points.${key}.title`)}</strong>
                    <span>{t(`points.${key}.body`)}</span>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="wa-notify__stage" aria-hidden>
            <article className="wa-notify__board">
              <header className="wa-notify__board-head">
                <p className="wa-notify__kicker">{t("board.kicker")}</p>
                <p className="wa-notify__live">
                  <span className="wa-notify__live-dot" />
                  {t("board.live")}
                </p>
              </header>

              <div className="wa-notify__events" role="presentation">
                {config.events.map((id, index) => (
                  <button
                    key={id}
                    type="button"
                    className={cn(
                      "wa-notify__event",
                      index === eventIndex && "is-on",
                    )}
                    onClick={() => setEventIndex(index)}
                  >
                    <span className="wa-notify__event-code">
                      {t(`events.${id}.code`)}
                    </span>
                    <span className="wa-notify__event-label">
                      {t(`events.${id}.label`)}
                    </span>
                  </button>
                ))}
              </div>

              <div className="wa-notify__flow">
                <div className="wa-notify__trigger">
                  <p className="wa-notify__flow-label">{t("board.trigger")}</p>
                  <p className="wa-notify__trigger-title">
                    {t(`events.${activeEvent}.label`)}
                  </p>
                  <p className="wa-notify__trigger-body">
                    {t(`events.${activeEvent}.body`)}
                  </p>
                </div>

                <div className="wa-notify__bridge" aria-hidden>
                  {t("board.then")}
                </div>

                <div className="wa-notify__actions">
                  <p className="wa-notify__flow-label">{t("board.actions")}</p>
                  <ul>
                    {ACTIONS.map(({ key, Icon }) => (
                      <li key={key}>
                        <span className="wa-notify__action-icon">
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <span>{t(`actions.${key}`)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="wa-notify__caption">{t("board.caption")}</p>
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
}
