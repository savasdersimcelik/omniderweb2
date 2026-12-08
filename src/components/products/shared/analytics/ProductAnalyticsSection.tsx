"use client";

import type { ComponentType, CSSProperties } from "react";
import {
  BellIcon,
  BotIcon,
  CalendarCheckIcon,
  CalendarDaysIcon,
  ChartColumnIcon,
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
import { Badge } from "@/components/reui/badge";
import { IconTile } from "@/components/reui/icon-tile";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import type { PlatformIconId } from "@/config/platforms";
import { cn } from "@/lib/utils";

import "./analytics-theme.css";

type ProductAnalyticsKind =
  | "message"
  | "email"
  | "comments"
  | "appointments"
  | "campaigns"
  | "ai-calls"
  | "link-shortener"
  | "marketplace";

type Tone = "awaiting" | "replied" | "auto" | "muted";
type Icon = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }>;

type SegmentConfig = { id: string; tone: Tone; height: number };
type ChannelConfig = { id: string; icon: PlatformIconId; width: string };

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

const I18N = {
  comments: "CommentsProductPage.analytics",
  message: "MessagingProductPage.analytics",
  email: "EmailProductPage.analytics",
  appointments: "AppointmentsProductPage.analytics",
  campaigns: "CampaignsProductPage.analytics",
  "ai-calls": "AiCallsProductPage.analytics",
  "link-shortener": "LinkShortenerProductPage.analytics",
  marketplace: "MarketplaceProductPage.analytics",
} as const;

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

function fillStyle(width: string): CSSProperties {
  return { width };
}

function trackStyle(ratio: number): CSSProperties {
  return { "--fill": `${Math.round(ratio * 100)}%` } as CSSProperties;
}

export function ProductAnalyticsSection({
  kind,
}: {
  kind: ProductAnalyticsKind;
}) {
  const t = useTranslations(I18N[kind]);
  const config = CONFIG[kind];
  const { SpeedIcon, RateIcon, MixIcon, TotalIcon } = config;

  return (
    <section
      id={config.sectionId}
      className="pd-an border-t border-line"
      aria-labelledby={config.titleId}
    >
      <Container className="section">
        <header className="section-intro pd-an__header">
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

        <div className="pd-an__bento">
          <article className="pd-an__hero">
            <div className="pd-an__hero-top">
              <IconTile
                variant="soft"
                size="lg"
                aria-hidden="true"
                className="pd-an__hero-tile"
              >
                <MixIcon />
              </IconTile>
              <div className="min-w-0">
                <p className="pd-an__kicker">{t("queue.hint")}</p>
                <h3 className="pd-an__hero-title">{t("queue.label")}</h3>
              </div>
              <p className="pd-an__hero-value tabular-nums">{t("queue.value")}</p>
            </div>

            <p className="pd-an__hero-copy text-pretty">{t("queue.barLabel")}</p>

            <ol
              className="pd-an__funnel"
              aria-label={t("queue.barLabel")}
            >
              {config.segments.map((segment) => (
                <li
                  key={segment.id}
                  className={cn("pd-an__funnel-row", `is-${segment.tone}`)}
                >
                  <div className="pd-an__funnel-meta">
                    <span>{t(`queue.segments.${segment.id}.label`)}</span>
                    <strong className="tabular-nums">
                      {t(`queue.segments.${segment.id}.count`)}
                    </strong>
                  </div>
                  <div className="pd-an__funnel-track" aria-hidden="true">
                    <i style={trackStyle(segment.height)} />
                  </div>
                </li>
              ))}
            </ol>
          </article>

          <div className="pd-an__side">
            <article className="pd-an__metric is-speed">
              <IconTile
                variant="soft"
                size="default"
                aria-hidden="true"
                className="pd-an__metric-tile"
              >
                <SpeedIcon />
              </IconTile>
              <div className="min-w-0">
                <p className="pd-an__metric-value tabular-nums">
                  {t("response.value")}
                </p>
                <h3 className="pd-an__metric-label">{t("response.label")}</h3>
                <p className="pd-an__metric-hint text-pretty">
                  {t("response.hint")}
                </p>
              </div>
            </article>

            <article className="pd-an__metric is-rate">
              <IconTile
                variant="soft"
                size="default"
                aria-hidden="true"
                className="pd-an__metric-tile"
              >
                <RateIcon />
              </IconTile>
              <div className="min-w-0">
                <p className="pd-an__metric-value tabular-nums">
                  {t("rate.value")}
                </p>
                <h3 className="pd-an__metric-label">{t("rate.label")}</h3>
                <p className="pd-an__metric-hint text-pretty">{t("rate.hint")}</p>
              </div>
            </article>

            <article className="pd-an__channels">
              <div className="pd-an__channels-head">
                <IconTile
                  variant="soft"
                  size="default"
                  aria-hidden="true"
                  className="pd-an__channels-tile"
                >
                  <TotalIcon />
                </IconTile>
                <div className="min-w-0">
                  <div className="pd-an__channels-title-row">
                    <h3 className="pd-an__metric-label">{t("total.label")}</h3>
                    <Badge variant="outline" radius="full">
                      <span className="tabular-nums">{t("total.value")}</span>
                    </Badge>
                  </div>
                  <p className="pd-an__metric-hint text-pretty">
                    {t("total.hint")}
                  </p>
                </div>
              </div>

              <div
                className="pd-an__stack"
                role="img"
                aria-label={t("total.hint")}
              >
                {config.channels.map((channel, index) => (
                  <span
                    key={channel.id}
                    className={cn("pd-an__stack-slice", `is-${index}`)}
                    style={fillStyle(channel.width)}
                    title={`${t(`total.names.${channel.id}`)} ${t(`total.channels.${channel.id}`)}`}
                  />
                ))}
              </div>

              <ul className="pd-an__channel-list">
                {config.channels.map((channel, index) => (
                  <li key={channel.id} className="pd-an__channel">
                    <span
                      className={cn("pd-an__channel-dot", `is-${index}`)}
                      aria-hidden="true"
                    />
                    {channel.id === "phone" ? (
                      <PhoneIcon className="size-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <PlatformIcon
                        name={channel.icon}
                        alt=""
                        size={14}
                        frameClassName="h-5 w-5"
                      />
                    )}
                    <span className="pd-an__channel-name min-w-0">
                      {t(`total.names.${channel.id}`)}
                    </span>
                    <span className="pd-an__channel-value tabular-nums">
                      {t(`total.channels.${channel.id}`)}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
}
