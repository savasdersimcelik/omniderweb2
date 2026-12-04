import { getTranslations } from "next-intl/server";
import {
  CommentsHero,
  type CommentsHeroCopy,
} from "@/components/products/comments/CommentsHero";

const COMMENT_INBOX = [
  { id: "igPrice", platform: "instagram" },
  { id: "googleReview", platform: "google-business" },
  { id: "msPost", platform: "facebook" },
  { id: "igStock", platform: "instagram" },
  { id: "googleBooking", platform: "google-business" },
  { id: "msSpam", platform: "facebook" },
] as const;

export async function CommentsProductPage() {
  const t = await getTranslations("CommentsProductPage");

  const copy: CommentsHeroCopy = {
    badge: t("hero.badge"),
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
    messages: COMMENT_INBOX.map(({ id, platform }) => ({
      platform,
      platformLabel: t(`hero.messages.${id}.platform`),
      sender: t(`hero.messages.${id}.sender`),
      text: t(`hero.messages.${id}.text`),
      time: t(`hero.messages.${id}.time`),
    })),
    sources: {
      title: t("hero.sources.title"),
      label: t("hero.sources.label"),
    },
    replyStat: {
      text: t("hero.stats.replyValue"),
      label: t("hero.stats.replyLabel"),
    },
    speedStat: {
      text: t("hero.stats.speedValue"),
      label: t("hero.stats.speedLabel"),
    },
  };

  return <CommentsHero copy={copy} />;
}
