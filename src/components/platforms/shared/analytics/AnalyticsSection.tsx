import type { LucideIcon } from "lucide-react";
import {
  ActivityIcon,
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
};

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
  const t = await getTranslations(`${namespace}.analytics`);
  const config = CONFIG[namespace];

  return (
    <section
      id="analytics"
      className="wa-analytics border-t border-line"
      aria-labelledby={config.titleId}
    >
      <Container className="section">
        <div className="wa-section-stack">
          <header className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <p className="wa-section-label">
              <ActivityIcon />
              {t("eyebrow")}
            </p>
            <h2
              id={config.titleId}
              className="heading-section mt-3 text-balance"
            >
              {t("title")}
            </h2>
            <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>
          </header>

          <div className="wa-analytics__kpis">
            {config.kpis.map(({ key, Icon, accent }) => (
              <article key={key} className="wa-analytics__kpi">
                <div className="wa-analytics__kpi-top">
                  <span>{t(`kpis.${key}.label`)}</span>
                  <span className="wa-analytics__kpi-icon" aria-hidden>
                    <Icon />
                  </span>
                </div>
                <div className="wa-analytics__kpi-value-row">
                  <span
                    className={cn(
                      "wa-analytics__kpi-value",
                      accent && "is-accent",
                    )}
                  >
                    {t(`kpis.${key}.value`)}
                  </span>
                  <span className="wa-analytics__kpi-badge">
                    {t(`kpis.${key}.badge`)}
                  </span>
                </div>
                <p className="wa-analytics__kpi-sub">{t(`kpis.${key}.sub`)}</p>
              </article>
            ))}
          </div>

          <div className="wa-analytics__panels">
            <article className="wa-analytics__panel">
              <div className="wa-analytics__panel-head">
                <div>
                  <h3 className="wa-analytics__panel-title">
                    {t("funnel.title")}
                  </h3>
                  <p className="wa-analytics__panel-sub">{t("funnel.subtitle")}</p>
                </div>
                <span className="wa-analytics__roi">{t("funnel.badge")}</span>
              </div>

              <div className="wa-analytics__funnel">
                {config.funnel.map((step) => (
                  <div key={step.key} className="wa-analytics__step">
                    <div className="wa-analytics__step-meta">
                      <span>{t(`funnel.steps.${step.key}.label`)}</span>
                      <span
                        className={cn(
                          "wa-analytics__step-value",
                          step.tone === "secondary" && "is-accent",
                        )}
                      >
                        {t(`funnel.steps.${step.key}.value`)}
                      </span>
                    </div>
                    <div className="wa-analytics__track">
                      <i
                        className={cn(
                          "wa-analytics__bar",
                          step.tone === "secondary" && "is-secondary",
                        )}
                        style={{ width: step.width }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="wa-analytics__aov">
                <span>{t("funnel.aovLabel")}</span>
                <strong>{t("funnel.aovValue")}</strong>
              </div>
            </article>

            <article className="wa-analytics__panel">
              <div className="wa-analytics__panel-head">
                <div>
                  <h3 className="wa-analytics__panel-title">
                    {t("sources.title")}
                  </h3>
                  <p className="wa-analytics__panel-sub">
                    {t("sources.subtitle")}
                  </p>
                </div>
              </div>

              <div className="wa-analytics__table-wrap">
                <table className="wa-analytics__table">
                  <thead>
                    <tr>
                      <th>{t("sources.columns.source")}</th>
                      <th>{t("sources.columns.reply")}</th>
                      <th>{t("sources.columns.lead")}</th>
                      <th>{t("sources.columns.order")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {config.sources.map((row) => (
                      <tr key={row.key}>
                        <td>
                          <p className="wa-analytics__source-name">
                            {t(`sources.rows.${row.key}.name`)}
                          </p>
                          <p className="wa-analytics__source-desc">
                            {t(`sources.rows.${row.key}.desc`)}
                          </p>
                        </td>
                        <td className="wa-analytics__mono">
                          {t(`sources.rows.${row.key}.reply`)}
                        </td>
                        <td className="wa-analytics__mono is-accent">
                          {t(`sources.rows.${row.key}.lead`)}
                        </td>
                        <td className="wa-analytics__order">
                          <span
                            className={cn(
                              "wa-analytics__order-pill",
                              `is-${row.orderTone}`,
                            )}
                          >
                            {t(`sources.rows.${row.key}.order`)}
                          </span>
                        </td>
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
