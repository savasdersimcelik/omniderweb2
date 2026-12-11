import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ActivityIcon,
  BadgeCheckIcon,
  BotIcon,
  ChartColumnIcon,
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
import { Badge } from "@/components/reui/badge";
import { cn } from "@/lib/utils";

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

function barStyle(width: string): CSSProperties {
  const raw = Number.parseFloat(width);
  const ratio = Number.isFinite(raw) ? Math.min(100, Math.max(12, raw)) : 40;
  return { "--bar": `${ratio}%` } as CSSProperties;
}

function orderBadge(tone: OrderTone): "success-light" | "info-light" | "secondary" {
  if (tone === "best") return "success-light";
  if (tone === "mid") return "info-light";
  return "secondary";
}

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
      className="wa-an border-t border-line"
      aria-labelledby={config.titleId}
    >
      <Container className="section">
        <div className="wa-an__shell">
          <header className="section-intro wa-an__intro">
            <div>
              <p className="wa-section-label">
                <ActivityIcon aria-hidden="true" />
                {t("eyebrow")}
              </p>
              <h2 id={config.titleId} className="heading-section mt-3">
                {t("title")}
              </h2>
            </div>
            <div className="wa-an__intro-side">
              <p className="text-body text-pretty">{t("subtitle")}</p>
              <Badge variant="primary-light" radius="full">
                <ChartColumnIcon aria-hidden="true" />
                {report("sample")}
              </Badge>
            </div>
          </header>

          {/* Unified report frame */}
          <div className="wa-an__frame">
            {/* Hairline-divided 4-KPI strip */}
            <div className="wa-an__kpis">
              {config.kpis.map(({ key, Icon, accent }) => (
                <article
                  key={key}
                  className={cn("wa-an__kpi", accent && "is-accent")}
                >
                  <div className="wa-an__kpi-head">
                    <h3 className="wa-an__kpi-label">{t(`kpis.${key}.label`)}</h3>
                    <span className="wa-an__kpi-icon" aria-hidden="true">
                      <Icon className="size-4" />
                    </span>
                  </div>

                  <div className="wa-an__kpi-metric">
                    <p className="wa-an__kpi-value tabular-nums">
                      {t(`kpis.${key}.value`)}
                    </p>
                    <Badge
                      variant={accent ? "success-light" : "secondary"}
                      radius="full"
                    >
                      {t(`kpis.${key}.badge`)}
                    </Badge>
                  </div>

                  <p className="wa-an__kpi-hint text-pretty">
                    {t(`kpis.${key}.sub`)}
                  </p>
                </article>
              ))}
            </div>

            {/* 2-column dashboard board */}
            <div className="wa-an__board">
              {/* Conversion funnel */}
              <div className="wa-an__panel is-funnel">
                <div className="wa-an__panel-head">
                  <div className="wa-an__panel-title-group">
                    <span className="wa-an__panel-icon" aria-hidden="true">
                      <ChartColumnIcon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="wa-an__panel-title">{t("funnel.title")}</h3>
                      <p className="wa-an__panel-kicker">
                        {t("funnel.subtitle")}
                      </p>
                    </div>
                  </div>
                  <Badge variant="info-light" radius="full">
                    {t("funnel.badge")}
                  </Badge>
                </div>

                <div className="wa-an__chart">
                  <div className="wa-an__gridlines" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <ol className="wa-an__bars" aria-label={t("funnel.title")}>
                    {config.funnel.map(({ key, width, tone }) => (
                      <li
                        key={key}
                        className={cn("wa-an__bar", `is-${tone}`)}
                        style={barStyle(width)}
                      >
                        <strong className="wa-an__bar-val tabular-nums">
                          {t(`funnel.steps.${key}.value`)}
                        </strong>
                        <div className="wa-an__bar-track" aria-hidden="true">
                          <i />
                        </div>
                        <span className="wa-an__bar-label">
                          {t(`funnel.steps.${key}.label`)}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="wa-an__outcome">
                  <span>{t("funnel.aovLabel")}</span>
                  <strong className="tabular-nums">
                    {t("funnel.aovValue")}
                  </strong>
                </div>
              </div>

              {/* Source breakdown table */}
              <div className="wa-an__panel is-sources">
                <div className="wa-an__panel-head">
                  <div className="wa-an__panel-title-group">
                    <span
                      className="wa-an__panel-icon is-sources"
                      aria-hidden="true"
                    >
                      <ShoppingBagIcon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <h3
                        id={`${config.titleId}-sources`}
                        className="wa-an__panel-title"
                      >
                        {t("sources.title")}
                      </h3>
                      <p className="wa-an__panel-kicker">
                        {t("sources.subtitle")}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="wa-an__table-wrap">
                  <table aria-labelledby={`${config.titleId}-sources`}>
                    <thead>
                      <tr>
                        {sourceColumns.map((key) => (
                          <th key={key} scope="col">
                            {t(`sources.columns.${key}`)}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {config.sources.map(({ key, orderTone }) => (
                        <tr key={key}>
                          <th scope="row">
                            <span>{t(`sources.rows.${key}.name`)}</span>
                            <small>{t(`sources.rows.${key}.desc`)}</small>
                          </th>
                          <td className="tabular-nums">
                            {t(`sources.rows.${key}.${replyKey}`)}
                          </td>
                          <td className="tabular-nums">
                            {t(`sources.rows.${key}.${midKey}`)}
                          </td>
                          <td>
                            <Badge variant={orderBadge(orderTone)} radius="full">
                              <span className="tabular-nums">
                                {t(`sources.rows.${key}.${endKey}`)}
                              </span>
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
