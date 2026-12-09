import { getTranslations } from "next-intl/server";
import {
  MessagingHero,
  type MessagingHeroCopy,
} from "@/components/products/shared/MessagingHero";
import { MessagingPlatformsMarqueeSection } from "@/components/products/messaging/MessagingPlatformsMarqueeSection";
import { MessagingConnectSection } from "@/components/products/messaging/MessagingConnectSection";
import { MessagingAiHandoffSection } from "@/components/products/messaging/MessagingAiHandoffSection";
import { ProductLanguagesSection } from "@/components/products/shared/languages/ProductLanguagesSection";
import { MessagingFlowSystemSection } from "@/components/products/messaging/MessagingFlowSystemSection";
import { MessagingRichInteractiveSection } from "@/components/products/messaging/MessagingRichInteractiveSection";
import { MessagingCampaignSection } from "@/components/products/messaging/MessagingCampaignSection";
import { MessagingAdsSection } from "@/components/products/messaging/MessagingAdsSection";
import { MessagingMediaAiSection } from "@/components/products/messaging/MessagingMediaAiSection";
import { MessagingHealthSection } from "@/components/products/messaging/MessagingHealthSection";
import { MessagingCrmExportSection } from "@/components/products/messaging/MessagingCrmExportSection";
import { ProductAnalyticsSection } from "@/components/products/shared/analytics/ProductAnalyticsSection";
import { ProductRestApiSection } from "@/components/products/shared/rest-api/ProductRestApiSection";

const MESSAGE_PLATFORMS = [
  "whatsapp-business",
  "whatsapp-personal",
  "instagram",
  "messenger",
  "telegram",
  "line",
  "webchat",
  "sms",
] as const;

export async function MessagingPage() {
  const t = await getTranslations("MessagingProductPage");
  const tTrust = await getTranslations("Trust");

  const copy: MessagingHeroCopy = {
    badge: t("hero.badge"),
    lead: t("hero.lead"),
    leadPhone: t("hero.leadPhone"),
    titleLines: [t("hero.titleLine1"), t("hero.titleLine2")],
    titleLinesPhone: [
      t("hero.titleLinePhone1"),
      t("hero.titleLinePhone2"),
      t("hero.titleLinePhone3"),
    ],
    primaryAction: {
      label: t("ctaPrimary"),
    },
    secondaryAction: {
      label: t("ctaSecondary"),
      href: "/register",
    },
    messageTitle: t("hero.liveInbox"),
    messageLabel: t("hero.liveInboxLabel"),
    messages: MESSAGE_PLATFORMS.map((platform) => ({
      platform,
      platformLabel: t(`hero.messages.${platform}.platform`),
      sender: t(`hero.messages.${platform}.sender`),
      text: t(`hero.messages.${platform}.text`),
      time: t(`hero.messages.${platform}.time`),
    })),
    meta: {
      metaLabel: tTrust("metaLabel"),
      providerLabel: tTrust("providerLabel"),
    },
    channelStat: {
      value: Number(t("hero.stats.channelsValue")),
      suffix: "+",
      label: t("hero.stats.channelsLabel"),
    },
    replyStat: {
      text: t("hero.stats.replyValue"),
      label: t("hero.stats.replyLabel"),
    },
  };

  return (
    <>
      <MessagingHero copy={copy} />
      <MessagingPlatformsMarqueeSection />
      <MessagingConnectSection />
      <MessagingAiHandoffSection />
      <MessagingFlowSystemSection />
      <MessagingRichInteractiveSection />
      <MessagingCampaignSection />
      <MessagingAdsSection />
      <MessagingMediaAiSection />
      <MessagingHealthSection />
      <ProductLanguagesSection kind="message" />
      <ProductAnalyticsSection kind="message" />
      <MessagingCrmExportSection />
      <ProductRestApiSection kind="message" />
    </>
  );
}
