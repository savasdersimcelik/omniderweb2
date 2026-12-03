import { getTranslations } from "next-intl/server";
import {
  EmailHero,
  type EmailHeroCopy,
} from "@/components/products/email/EmailHero";

export async function EmailProductPage() {
  const t = await getTranslations("EmailProductPage");

  const copy: EmailHeroCopy = {
    eyebrow: t("hero.eyebrow"),
    title: t("hero.title"),
    description: t("hero.description"),
    primaryAction: {
      label: t("ctaPrimary"),
    },
    secondaryAction: {
      label: t("ctaSecondary"),
      href: "/register",
    },
    stats: [
      {
        value: Number(t("hero.stats.mailboxesValue")),
        suffix: "+",
        label: t("hero.stats.mailboxesLabel"),
      },
      {
        value: Number(t("hero.stats.foldersValue")),
        label: t("hero.stats.foldersLabel"),
      },
      {
        value: Number(t("hero.stats.deliveryValue")),
        decimals: 1,
        suffix: "%",
        label: t("hero.stats.deliveryLabel"),
      },
      {
        value: Number(t("hero.stats.routeValue")),
        suffix: "s",
        label: t("hero.stats.routeLabel"),
      },
    ],
  };

  return <EmailHero copy={copy} />;
}
