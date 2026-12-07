import {
  BellIcon,
  BatteryFullIcon,
  InboxIcon,
  ListFilterIcon,
  ListChecksIcon,
  WifiIcon,
  MailIcon,
  MessageSquareIcon,
  SheetIcon,
  SmartphoneIcon,
  WebhookIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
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
  { key: "push", Icon: BellIcon },
  { key: "whatsapp", Icon: MessageSquareIcon },
  { key: "sms", Icon: SmartphoneIcon },
  { key: "email", Icon: MailIcon },
  { key: "webhook", Icon: WebhookIcon },
  { key: "sheet", Icon: SheetIcon },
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
  const copy = useTranslations("PlatformNotificationPreview");

  return (
    <section id="notifications" className="wa-notify border-t border-line" aria-labelledby={config.titleId}>
      <Container className="section">
        <header className="section-intro notify-intro">
          <div>
            <p className="wa-section-label"><BellIcon aria-hidden="true" />{t("eyebrow")}</p>
            <h2 id={config.titleId} className="heading-section mt-3 text-balance">{copy("title")}</h2>
          </div>
          <p className="text-body text-pretty">{copy("intro")}</p>
        </header>

        <div className="notify-spread">
          <div className="notify-rule">
            <h3>{copy("example")}</h3>
            <ol className="notify-steps">
              <li>
                <InboxIcon aria-hidden="true" />
                <div><strong>{t("events.message.label")}</strong><p>{t("events.message.body")}</p></div>
              </li>
              <li><ListFilterIcon aria-hidden="true" /><strong>{copy("scope")}</strong></li>
              <li><BellIcon aria-hidden="true" /><strong>{copy("send")}</strong></li>
            </ol>
            <p className="notify-others">{copy("others")}</p>
            <ul className="notify-tags">
              {config.events.slice(1).map((id) => <li key={id}>{t(`events.${id}.label`)}</li>)}
            </ul>
          </div>

          <figure className="notify-stage">
            <figcaption>{copy("phone")}</figcaption>
            <div className="notify-phone">
              <div className="notify-status" aria-hidden="true">
                <span>09:41</span><i /><span><WifiIcon /><BatteryFullIcon /></span>
              </div>
              <div className="notify-clock" aria-hidden="true">09:41</div>
              <div className="notify-alert">
                <span className="notify-app-icon"><BellIcon aria-hidden="true" /></span>
                <div>
                  <div className="notify-app"><strong>Omnider</strong><small>{copy("now")}</small></div>
                  <strong>{t("events.message.label")}</strong>
                  <p>{copy("message")}</p>
                </div>
              </div>
            </div>
          </figure>
        </div>
        <div className="notify-destinations">
          <h3>{copy("channels")}</h3>
          <ul>{ACTIONS.map(({ key, Icon }) => (
            <li key={key}><Icon aria-hidden="true" />{t(`actions.${key}`)}</li>
          ))}</ul>
        </div>
        <p className="notify-tracking"><ListChecksIcon aria-hidden="true" />{copy("tracking")}</p>
      </Container>
    </section>
  );
}
