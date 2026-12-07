import type { LucideIcon } from "lucide-react";
import {
  ActivityIcon,
  ChartColumnIcon,
  BadgeCheckIcon,
  BotIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  PackageIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  SparklesIcon,
  StarIcon,
  UserPlusIcon,
  ZapIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import "./analytics-theme.css";

export type AnalyticsNamespace =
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
  | "PlatformSms"
  | "PlatformGoogleBusiness";

type OrderTone = "best" | "mid" | "soft";
type FunnelTone = "primary" | "secondary";

type KpiDef = { key: string; Icon: LucideIcon; accent: boolean };
type FunnelDef = { key: string; width: string; tone: FunnelTone };
type SourceDef = { key: string; orderTone: OrderTone };

type AnalyticsConfig = {
  titleId: string;
  kpis: readonly KpiDef[];
  funnel: readonly FunnelDef[];
  sources: readonly SourceDef[];
  sourceColumns?: readonly [string, string, string, string];
};

const LEAD_COLUMNS = ["source", "reply", "lead", "order"] as const;

const CONFIG: Record<AnalyticsNamespace, AnalyticsConfig> = {
  PlatformWhatsAppBusiness: {
    titleId: "wa-biz-analytics-title",
    kpis: [
      { key: "speed", Icon: ZapIcon, accent: false },
      { key: "lead", Icon: UserPlusIcon, accent: false },
      { key: "order", Icon: ShoppingBagIcon, accent: true },
      { key: "fail", Icon: BadgeCheckIcon, accent: false },
    ],
    funnel: [
      { key: "chats", width: "100%", tone: "primary" },
      { key: "fast", width: "99%", tone: "primary" },
      { key: "leads", width: "58%", tone: "secondary" },
      { key: "orders", width: "39%", tone: "secondary" },
    ],
    sources: [
      { key: "ctwa", orderTone: "best" },
      { key: "campaigns", orderTone: "mid" },
      { key: "web", orderTone: "mid" },
      { key: "organic", orderTone: "soft" },
    ],
  },
  PlatformWhatsAppPersonal: {
    titleId: "wa-personal-analytics-title",
    kpis: [
      { key: "reply", Icon: MessageCircleIcon, accent: false },
      { key: "resolve", Icon: SparklesIcon, accent: true },
      { key: "catalog", Icon: PackageIcon, accent: false },
      { key: "uptime", Icon: ShieldCheckIcon, accent: false },
    ],
    funnel: [
      { key: "sessions", width: "100%", tone: "primary" },
      { key: "replied", width: "94%", tone: "primary" },
      { key: "intent", width: "67%", tone: "secondary" },
      { key: "converted", width: "41%", tone: "secondary" },
    ],
    sources: [
      { key: "qr", orderTone: "best" },
      { key: "organic", orderTone: "mid" },
      { key: "catalog", orderTone: "mid" },
      { key: "contact", orderTone: "soft" },
    ],
    sourceColumns: ["source", "reply", "intent", "convert"],
  },
  PlatformInstagram: {
    titleId: "ig-analytics-title",
    kpis: [
      { key: "speed", Icon: ZapIcon, accent: false },
      { key: "lead", Icon: UserPlusIcon, accent: false },
      { key: "order", Icon: ShoppingBagIcon, accent: true },
      { key: "comment", Icon: MessageCircleIcon, accent: false },
    ],
    funnel: [
      { key: "chats", width: "100%", tone: "primary" },
      { key: "fast", width: "99%", tone: "primary" },
      { key: "leads", width: "61%", tone: "secondary" },
      { key: "orders", width: "35%", tone: "secondary" },
    ],
    sources: [
      { key: "ads", orderTone: "best" },
      { key: "stories", orderTone: "mid" },
      { key: "comments", orderTone: "mid" },
      { key: "organic", orderTone: "soft" },
    ],
  },
  PlatformMessenger: {
    titleId: "ms-analytics-title",
    kpis: [
      { key: "speed", Icon: ZapIcon, accent: false },
      { key: "lead", Icon: UserPlusIcon, accent: false },
      { key: "order", Icon: ShoppingBagIcon, accent: true },
      { key: "fail", Icon: BadgeCheckIcon, accent: false },
    ],
    funnel: [
      { key: "chats", width: "100%", tone: "primary" },
      { key: "fast", width: "99%", tone: "primary" },
      { key: "leads", width: "56%", tone: "secondary" },
      { key: "orders", width: "36%", tone: "secondary" },
    ],
    sources: [
      { key: "ads", orderTone: "best" },
      { key: "comments", orderTone: "mid" },
      { key: "plugin", orderTone: "mid" },
      { key: "organic", orderTone: "soft" },
    ],
  },
  PlatformLine: {
    titleId: "ln-analytics-title",
    kpis: [
      { key: "speed", Icon: ZapIcon, accent: false },
      { key: "lead", Icon: UserPlusIcon, accent: false },
      { key: "order", Icon: ShoppingBagIcon, accent: true },
      { key: "location", Icon: MapPinIcon, accent: false },
    ],
    funnel: [
      { key: "chats", width: "100%", tone: "primary" },
      { key: "fast", width: "99%", tone: "primary" },
      { key: "leads", width: "59%", tone: "secondary" },
      { key: "orders", width: "38%", tone: "secondary" },
    ],
    sources: [
      { key: "qr", orderTone: "best" },
      { key: "flex", orderTone: "mid" },
      { key: "location", orderTone: "mid" },
      { key: "organic", orderTone: "soft" },
    ],
  },
  PlatformTelegram: {
    titleId: "tg-analytics-title",
    kpis: [
      { key: "speed", Icon: ZapIcon, accent: false },
      { key: "lead", Icon: UserPlusIcon, accent: false },
      { key: "order", Icon: ShoppingBagIcon, accent: true },
      { key: "bot", Icon: BotIcon, accent: false },
    ],
    funnel: [
      { key: "chats", width: "100%", tone: "primary" },
      { key: "fast", width: "99%", tone: "primary" },
      { key: "leads", width: "57%", tone: "secondary" },
      { key: "orders", width: "37%", tone: "secondary" },
    ],
    sources: [
      { key: "deeplink", orderTone: "best" },
      { key: "bot", orderTone: "mid" },
      { key: "personal", orderTone: "mid" },
      { key: "channel", orderTone: "soft" },
    ],
  },
  PlatformWebchat: {
    titleId: "wc-analytics-title",
    kpis: [
      { key: "speed", Icon: ZapIcon, accent: false },
      { key: "lead", Icon: UserPlusIcon, accent: false },
      { key: "order", Icon: ShoppingBagIcon, accent: true },
      { key: "bot", Icon: BotIcon, accent: false },
    ],
    funnel: [
      { key: "chats", width: "100%", tone: "primary" },
      { key: "fast", width: "99%", tone: "primary" },
      { key: "leads", width: "57%", tone: "secondary" },
      { key: "orders", width: "37%", tone: "secondary" },
    ],
    sources: [
      { key: "product", orderTone: "best" },
      { key: "cart", orderTone: "mid" },
      { key: "checkout", orderTone: "mid" },
      { key: "home", orderTone: "soft" },
    ],
  },
  PlatformEmail: {
    titleId: "em-analytics-title",
    kpis: [
      { key: "speed", Icon: ZapIcon, accent: false },
      { key: "reply", Icon: MailIcon, accent: false },
      { key: "lead", Icon: UserPlusIcon, accent: true },
      { key: "deliver", Icon: BadgeCheckIcon, accent: false },
    ],
    funnel: [
      { key: "inbox", width: "100%", tone: "primary" },
      { key: "fast", width: "96%", tone: "primary" },
      { key: "leads", width: "52%", tone: "secondary" },
      { key: "closed", width: "34%", tone: "secondary" },
    ],
    sources: [
      { key: "campaigns", orderTone: "best" },
      { key: "support", orderTone: "mid" },
      { key: "transactional", orderTone: "mid" },
      { key: "organic", orderTone: "soft" },
    ],
  },
  PlatformGmail: {
    titleId: "gm-analytics-title",
    kpis: [
      { key: "speed", Icon: ZapIcon, accent: false },
      { key: "reply", Icon: MailIcon, accent: false },
      { key: "lead", Icon: UserPlusIcon, accent: true },
      { key: "deliver", Icon: BadgeCheckIcon, accent: false },
    ],
    funnel: [
      { key: "inbox", width: "100%", tone: "primary" },
      { key: "fast", width: "97%", tone: "primary" },
      { key: "leads", width: "54%", tone: "secondary" },
      { key: "closed", width: "36%", tone: "secondary" },
    ],
    sources: [
      { key: "labels", orderTone: "best" },
      { key: "support", orderTone: "mid" },
      { key: "sales", orderTone: "mid" },
      { key: "organic", orderTone: "soft" },
    ],
  },
  PlatformOutlook: {
    titleId: "ol-analytics-title",
    kpis: [
      { key: "speed", Icon: ZapIcon, accent: false },
      { key: "reply", Icon: MailIcon, accent: false },
      { key: "lead", Icon: UserPlusIcon, accent: true },
      { key: "deliver", Icon: BadgeCheckIcon, accent: false },
    ],
    funnel: [
      { key: "inbox", width: "100%", tone: "primary" },
      { key: "fast", width: "95%", tone: "primary" },
      { key: "leads", width: "50%", tone: "secondary" },
      { key: "closed", width: "33%", tone: "secondary" },
    ],
    sources: [
      { key: "shared", orderTone: "best" },
      { key: "support", orderTone: "mid" },
      { key: "sales", orderTone: "mid" },
      { key: "organic", orderTone: "soft" },
    ],
  },
  PlatformSms: {
    titleId: "sms-analytics-title",
    kpis: [
      { key: "speed", Icon: ZapIcon, accent: false },
      { key: "reply", Icon: MessageCircleIcon, accent: false },
      { key: "lead", Icon: UserPlusIcon, accent: true },
      { key: "deliver", Icon: BadgeCheckIcon, accent: false },
    ],
    funnel: [
      { key: "sent", width: "100%", tone: "primary" },
      { key: "delivered", width: "98%", tone: "primary" },
      { key: "replied", width: "44%", tone: "secondary" },
      { key: "converted", width: "28%", tone: "secondary" },
    ],
    sources: [
      { key: "otp", orderTone: "best" },
      { key: "campaigns", orderTone: "mid" },
      { key: "alerts", orderTone: "mid" },
      { key: "organic", orderTone: "soft" },
    ],
  },
  PlatformGoogleBusiness: {
    titleId: "gb-analytics-title",
    kpis: [
      { key: "speed", Icon: ZapIcon, accent: false },
      { key: "lead", Icon: UserPlusIcon, accent: false },
      { key: "review", Icon: StarIcon, accent: true },
      { key: "fail", Icon: BadgeCheckIcon, accent: false },
    ],
    funnel: [
      { key: "messages", width: "100%", tone: "primary" },
      { key: "fast", width: "97%", tone: "primary" },
      { key: "leads", width: "55%", tone: "secondary" },
      { key: "booked", width: "32%", tone: "secondary" },
    ],
    sources: [
      { key: "maps", orderTone: "best" },
      { key: "search", orderTone: "mid" },
      { key: "posts", orderTone: "mid" },
      { key: "organic", orderTone: "soft" },
    ],
  },
};

type AnalyticsSectionProps = {
  namespace: AnalyticsNamespace;
};

export async function AnalyticsSection({ namespace }: AnalyticsSectionProps) {
  const [t, report] = await Promise.all([
    getTranslations(`${namespace}.analytics`),
    getTranslations("PlatformAnalyticsReport"),
  ]);
  const config = CONFIG[namespace];
  const sourceColumns = config.sourceColumns ?? LEAD_COLUMNS;
  const [, replyKey, midKey, endKey] = sourceColumns;

  return (
    <section
      id="analytics"
      className="wa-analytics border-t border-line"
      aria-labelledby={config.titleId}
    >
      <Container className="section">
        <header className="section-intro analytics-intro">
          <div>
            <p className="wa-section-label"><ActivityIcon aria-hidden="true" />{t("eyebrow")}</p>
            <h2 id={config.titleId} className="heading-section mt-3 text-balance">{t("title")}</h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="analytics-report">
          <p className="analytics-masthead"><ChartColumnIcon aria-hidden="true" />{report("sample")}</p>
          <dl className="analytics-metrics">
            {config.kpis.map(({ key, Icon, accent }) => (
              <div key={key} className={accent ? "analytics-metric-featured" : undefined}>
                <dt><Icon aria-hidden="true" />{t(`kpis.${key}.label`)}</dt>
                <dd>
                  <strong>{t(`kpis.${key}.value`)}</strong>
                  <span>{t(`kpis.${key}.badge`)}</span>
                  <p>{t(`kpis.${key}.sub`)}</p>
                </dd>
              </div>
            ))}
          </dl>

          <div className="analytics-detail">
            <article className="analytics-chart">
              <h3>{t("funnel.title")}</h3>
              <p className="analytics-sub">{t("funnel.subtitle")}</p>
              <ol className="analytics-stages">
                {config.funnel.map(({ key, width, tone }) => (
                  <li key={key}>
                    <div className="analytics-stage-meta">
                      <span>{t(`funnel.steps.${key}.label`)}</span>
                      <strong>{t(`funnel.steps.${key}.value`)}</strong>
                    </div>
                    <div className="analytics-track" aria-hidden="true">
                      <i data-tone={tone} style={{ width }} />
                    </div>
                  </li>
                ))}
              </ol>
              <div className="analytics-outcome"><span>{t("funnel.aovLabel")}</span><strong>{t("funnel.aovValue")}</strong></div>
            </article>

            <article className="analytics-sources">
              <h3 id={`${config.titleId}-sources`}>{t("sources.title")}</h3>
              <p className="analytics-sub">{t("sources.subtitle")}</p>
              <div className="analytics-table-wrap">
                <table aria-labelledby={`${config.titleId}-sources`}>
                  <thead>
                    <tr>
                      {sourceColumns.map((key) => (
                        <th key={key} scope="col">{t(`sources.columns.${key}`)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {config.sources.map(({ key, orderTone }) => (
                      <tr key={key}>
                        <th scope="row">
                          {t(`sources.rows.${key}.name`)}
                          <small>{t(`sources.rows.${key}.desc`)}</small>
                        </th>
                        <td>{t(`sources.rows.${key}.${replyKey}`)}</td>
                        <td>{t(`sources.rows.${key}.${midKey}`)}</td>
                        <td><strong data-tone={orderTone}>{t(`sources.rows.${key}.${endKey}`)}</strong></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
}
