import { getTranslations } from "next-intl/server";
import { HeroTrust } from "@/components/trust";
import { InboxDemo } from "@/components/platforms/shared/inbox/InboxSection";
import { PlatformOrbitHero } from "@/components/platforms/shared/PlatformOrbitHero";

export async function InstagramHero() {
  const t = await getTranslations("PlatformInstagram");

  return (
    <PlatformOrbitHero
      titleId="ig-biz-hero-title"
      className="ig-biz-hero"
      badge={t("hero.badge")}
      titleLine1={t("hero.titleLine1")}
      titleLinePhone1={t("hero.titleLinePhone1")}
      titleLinePhone2={t("hero.titleLinePhone2")}
      titleLine2={t("hero.titleLine2")}
      description={t("hero.description")}
      descriptionPhone={t("hero.descriptionPhone")}
      iconSrc="/icons/platforms/instagram.png"
      trust={<HeroTrust className="home-hero__trust max-w-none flex-row flex-nowrap items-center justify-center" />}
      demo={<InboxDemo namespace="PlatformInstagram" />}
    />
  );
}
