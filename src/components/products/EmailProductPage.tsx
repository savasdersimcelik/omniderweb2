import { getTranslations } from "next-intl/server";
import { EmailAiHandoffSection } from "@/components/products/email/EmailAiHandoffSection";
import { EmailCampaignSection } from "@/components/products/email/EmailCampaignSection";
import { EmailComposerSection } from "@/components/products/email/EmailComposerSection";
import { EmailConnectSection } from "@/components/products/email/EmailConnectSection";
import { EmailDeliverabilitySection } from "@/components/products/email/EmailDeliverabilitySection";
import { EmailFoldersSection } from "@/components/products/email/EmailFoldersSection";
import { EmailLanguagesSection } from "@/components/products/email/EmailLanguagesSection";
import { EmailLifecycleSection } from "@/components/products/email/EmailLifecycleSection";
import { EmailReputationSection } from "@/components/products/email/EmailReputationSection";
import { ProductAnalyticsSection } from "@/components/products/shared/analytics/ProductAnalyticsSection";
import { ProductRestApiSection } from "@/components/products/shared/rest-api/ProductRestApiSection";
import {
  EmailHero,
  type EmailHeroCopy,
} from "@/components/products/email/EmailHero";

const EMAIL_INBOX = [
  { id: "gmailInvoice", platform: "gmail" },
  { id: "outlookNotes", platform: "outlook" },
  { id: "domainOrder", platform: "email" },
  { id: "gmailReturn", platform: "gmail" },
  { id: "outlookAccess", platform: "outlook" },
  { id: "domainQuote", platform: "email" },
] as const;

export async function EmailProductPage() {
  const t = await getTranslations("EmailProductPage");

  const copy: EmailHeroCopy = {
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
    messages: EMAIL_INBOX.map(({ id, platform }) => ({
      platform,
      platformLabel: t(`hero.messages.${id}.platform`),
      sender: t(`hero.messages.${id}.sender`),
      text: t(`hero.messages.${id}.text`),
      time: t(`hero.messages.${id}.time`),
    })),
    providers: {
      title: t("hero.providers.title"),
      label: t("hero.providers.label"),
    },
    mailboxStat: {
      value: Number(t("hero.stats.mailboxesValue")),
      suffix: "+",
      label: t("hero.stats.mailboxesLabel"),
    },
    deliveryStat: {
      text: t("hero.stats.deliveryValue"),
      label: t("hero.stats.deliveryLabel"),
    },
  };

  return (
    <>
      <EmailHero copy={copy} />
      <EmailConnectSection />
      <EmailDeliverabilitySection />
      <EmailReputationSection />
      <EmailAiHandoffSection />
      <EmailFoldersSection />
      <EmailComposerSection />
      <EmailCampaignSection />
      <EmailLifecycleSection />
      <ProductAnalyticsSection kind="email" />
      <EmailLanguagesSection />
      <ProductRestApiSection kind="email" />
    </>
  );
}
