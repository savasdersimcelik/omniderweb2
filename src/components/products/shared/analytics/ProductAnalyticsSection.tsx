"use client";

import type { ComponentType, CSSProperties } from "react";
import {
  BotIcon,
  CalendarCheckIcon,
  CalendarDaysIcon,
  ChartColumnIcon,
  BellIcon,
  ClockIcon,
  InboxIcon,
  Link2Icon,
  MailIcon,
  MegaphoneIcon,
  MessagesSquareIcon,
  MousePointerClickIcon,
  PhoneIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  SparklesIcon,
  StoreIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import type { PlatformIconId } from "@/config/platforms";

import "./analytics-theme.css";

type ProductAnalyticsKind = "message" | "email" | "comments" | "appointments" | "campaigns" | "ai-calls" | "link-shortener" | "marketplace";
type Tone = "awaiting" | "replied" | "auto" | "muted";
type Icon = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }>;

type SegmentConfig = {
  id: string;
  tone: Tone;
  height: number;
};

type ChannelConfig = {
  id: string;
  icon: PlatformIconId;
  width: string;
};

type KindConfig = {
  sectionId: string;
  titleId: string;
  SpeedIcon: Icon;
  RateIcon: Icon;
  MixIcon: Icon;
  TotalIcon: Icon;
  segments: readonly SegmentConfig[];
  channels: readonly ChannelConfig[];
};

const CONFIG = {
  comments: {
    sectionId: "comments-analytics",
    titleId: "comments-analytics-title",
    SpeedIcon: ClockIcon,
    RateIcon: SparklesIcon,
    MixIcon: InboxIcon,
    TotalIcon: MessagesSquareIcon,
    segments: [
      { id: "awaiting", tone: "awaiting", height: 0.55 },
      { id: "replied", tone: "replied", height: 1 },
      { id: "auto_replied", tone: "auto", height: 0.45 },
      { id: "hidden", tone: "muted", height: 0.18 },
    ],
    channels: [
      { id: "instagram", icon: "instagram", width: "46%" },
      { id: "facebook", icon: "facebook", width: "33%" },
      { id: "google", icon: "google-business", width: "21%" },
    ],
  },
  message: {
    sectionId: "messaging-analytics",
    titleId: "messaging-analytics-title",
    SpeedIcon: ClockIcon,
    RateIcon: BotIcon,
    MixIcon: InboxIcon,
    TotalIcon: MessagesSquareIcon,
    segments: [
      { id: "waiting", tone: "awaiting", height: 0.72 },
      { id: "agent", tone: "replied", height: 1 },
      { id: "bot", tone: "auto", height: 0.56 },
      { id: "closed", tone: "muted", height: 0.36 },
    ],
    channels: [
      { id: "whatsapp-business", icon: "whatsapp-business", width: "42%" },
      { id: "instagram", icon: "instagram", width: "24%" },
      { id: "messenger", icon: "messenger", width: "18%" },
      { id: "sms", icon: "sms", width: "15%" },
    ],
  },
  email: {
    sectionId: "email-analytics",
    titleId: "email-analytics-title",
    SpeedIcon: ClockIcon,
    RateIcon: ShieldCheckIcon,
    MixIcon: InboxIcon,
    TotalIcon: MailIcon,
    segments: [
      { id: "waiting", tone: "awaiting", height: 0.34 },
      { id: "replied", tone: "replied", height: 1 },
      { id: "auto", tone: "auto", height: 0.59 },
      { id: "agent", tone: "muted", height: 0.17 },
    ],
    channels: [
      { id: "gmail", icon: "gmail", width: "45%" },
      { id: "outlook", icon: "outlook", width: "34%" },
      { id: "email", icon: "email", width: "21%" },
    ],
  },
  appointments: {
    sectionId: "appointments-analytics",
    titleId: "appointments-analytics-title",
    SpeedIcon: ClockIcon,
    RateIcon: CalendarCheckIcon,
    MixIcon: InboxIcon,
    TotalIcon: CalendarDaysIcon,
    segments: [
      { id: "pending", tone: "awaiting", height: 0.42 },
      { id: "confirmed", tone: "replied", height: 1 },
      { id: "completed", tone: "auto", height: 0.7 },
      { id: "no_show", tone: "muted", height: 0.22 },
    ],
    channels: [
      { id: "whatsapp", icon: "whatsapp", width: "48%" },
      { id: "instagram", icon: "instagram", width: "32%" },
      { id: "webchat", icon: "webchat", width: "20%" },
    ],
  },
  campaigns: {
    sectionId: "campaigns-analytics",
    titleId: "campaigns-analytics-title",
    SpeedIcon: ClockIcon,
    RateIcon: MousePointerClickIcon,
    MixIcon: InboxIcon,
    TotalIcon: MegaphoneIcon,
    segments: [
      { id: "sent", tone: "awaiting", height: 1 },
      { id: "delivered", tone: "auto", height: 0.94 },
      { id: "read", tone: "replied", height: 0.66 },
      { id: "replied", tone: "muted", height: 0.22 },
    ],
    channels: [
      { id: "whatsapp", icon: "whatsapp-business", width: "52%" },
      { id: "email", icon: "email", width: "31%" },
      { id: "sms", icon: "sms", width: "17%" },
    ],
  },
  "ai-calls": {
    sectionId: "ai-calls-analytics",
    titleId: "ai-calls-analytics-title",
    SpeedIcon: ClockIcon,
    RateIcon: CalendarCheckIcon,
    MixIcon: InboxIcon,
    TotalIcon: PhoneIcon,
    segments: [
      { id: "booked", tone: "replied", height: 1 },
      { id: "info", tone: "auto", height: 0.72 },
      { id: "transfer", tone: "awaiting", height: 0.48 },
      { id: "callback", tone: "muted", height: 0.28 },
    ],
    channels: [
      { id: "phone", icon: "webchat", width: "62%" },
      { id: "web", icon: "webchat", width: "38%" },
    ],
  },
  "link-shortener": {
    sectionId: "link-shortener-analytics",
    titleId: "link-shortener-analytics-title",
    SpeedIcon: ClockIcon,
    RateIcon: MousePointerClickIcon,
    MixIcon: MailIcon,
    TotalIcon: Link2Icon,
    segments: [
      { id: "sent", tone: "muted", height: 1 },
      { id: "opened", tone: "awaiting", height: 0.65 },
      { id: "clicked", tone: "auto", height: 0.26 },
      { id: "repeat", tone: "replied", height: 0.28 },
    ],
    channels: [
      { id: "email", icon: "email", width: "45%" },
      { id: "whatsapp", icon: "whatsapp", width: "40%" },
      { id: "sms", icon: "sms", width: "15%" },
    ],
  },
  marketplace: {
    sectionId: "marketplace-analytics",
    titleId: "marketplace-analytics-title",
    SpeedIcon: ClockIcon,
    RateIcon: ShoppingBagIcon,
    MixIcon: StoreIcon,
    TotalIcon: BellIcon,
    segments: [
      { id: "new", tone: "awaiting", height: 0.72 },
      { id: "preparing", tone: "auto", height: 0.9 },
      { id: "invoiced", tone: "muted", height: 0.48 },
      { id: "shipped", tone: "replied", height: 1 },
    ],
    channels: [
      { id: "whatsapp", icon: "whatsapp-business", width: "48%" },
      { id: "email", icon: "email", width: "34%" },
      { id: "sms", icon: "sms", width: "18%" },
    ],
  },
} as const satisfies Record<ProductAnalyticsKind, KindConfig>;

function barStyle(height: number): CSSProperties {
  return { "--h": height } as CSSProperties;
}

function chartStyle(columns: number): CSSProperties {
  return { "--cols": columns } as CSSProperties;
}

export function ProductAnalyticsSection({ kind }: { kind: ProductAnalyticsKind }) {
  const messaging = useTranslations("MessagingProductPage.analytics");
  const email = useTranslations("EmailProductPage.analytics");
  const comments = useTranslations("CommentsProductPage.analytics");
  const appointments = useTranslations("AppointmentsProductPage.analytics");
  const campaigns = useTranslations("CampaignsProductPage.analytics");
  const aiCalls = useTranslations("AiCallsProductPage.analytics");
  const linkShortener = useTranslations("LinkShortenerProductPage.analytics");
  const marketplace = useTranslations("MarketplaceProductPage.analytics");
  const t = kind === "email"
    ? email
    : kind === "comments"
      ? comments
      : kind === "appointments"
        ? appointments
        : kind === "campaigns"
          ? campaigns
          : kind === "ai-calls"
            ? aiCalls
            : kind === "link-shortener"
              ? linkShortener
              : kind === "marketplace"
                ? marketplace
                : messaging;
  const config = CONFIG[kind];
  const { SpeedIcon, RateIcon, MixIcon, TotalIcon } = config;

  return (
    <section
      id={config.sectionId}
      className="pd-stats border-t border-line"
      aria-labelledby={config.titleId}
    >
      <Container className="section">
        <header className="section-intro pd-stats__header">
          <div>
            <p className="wa-section-label">
              <ChartColumnIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id={config.titleId} className="heading-section mt-3">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="pd-stats__grid">
          <article className="pd-stats__card">
            <SpeedIcon aria-hidden="true" />
            <p className="pd-stats__value">{t("response.value")}</p>
            <h3 className="pd-stats__label">{t("response.label")}</h3>
            <p className="pd-stats__hint">{t("response.hint")}</p>
          </article>

          <article className="pd-stats__card">
            <RateIcon aria-hidden="true" />
            <p className="pd-stats__value">{t("rate.value")}</p>
            <h3 className="pd-stats__label">{t("rate.label")}</h3>
            <p className="pd-stats__hint">{t("rate.hint")}</p>
          </article>

          <article className="pd-stats__card pd-stats__card--tall">
            <MixIcon aria-hidden="true" />
            <p className="pd-stats__value">{t("queue.value")}</p>
            <h3 className="pd-stats__label">{t("queue.label")}</h3>
            <p className="pd-stats__hint">{t("queue.hint")}</p>
            <div
              className="pd-stats__chart"
              role="img"
              aria-label={t("queue.barLabel")}
              style={chartStyle(config.segments.length)}
            >
              {config.segments.map((segment) => (
                <div key={segment.id} className={`pd-stats__col is-${segment.tone}`}>
                  <span className="pd-stats__track">
                    <span className="pd-stats__bar" style={barStyle(segment.height)} />
                  </span>
                  <span className="pd-stats__count tabular-nums">
                    {t(`queue.segments.${segment.id}.count`)}
                  </span>
                  <span className="pd-stats__name">{t(`queue.segments.${segment.id}.label`)}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="pd-stats__card">
            <TotalIcon aria-hidden="true" />
            <p className="pd-stats__value">{t("total.value")}</p>
            <h3 className="pd-stats__label">{t("total.label")}</h3>
            <p className="pd-stats__hint">{t("total.hint")}</p>
          </article>

          <article className="pd-stats__card">
            <ul className="pd-stats__channels">
              {config.channels.map((channel) => (
                <li key={channel.id} className="pd-stats__channel">
                  {channel.id === "phone" ? (
                    <PhoneIcon className="size-4" aria-hidden="true" />
                  ) : (
                    <PlatformIcon name={channel.icon} alt="" size={16} frameClassName="h-5 w-5" />
                  )}
                  <span className="min-w-0">
                    <span className="pd-stats__channel-name">{t(`total.names.${channel.id}`)}</span>
                    <span className="pd-stats__meter" aria-hidden="true">
                      <span style={{ width: channel.width }} />
                    </span>
                  </span>
                  <span className="text-sm font-medium tabular-nums">
                    {t(`total.channels.${channel.id}`)}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Container>
    </section>
  );
}
