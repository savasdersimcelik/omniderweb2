import { getTranslations } from "next-intl/server";
import { HeroTrust } from "@/components/trust";
import { WhatsAppBusinessHeroClient } from "./WhatsAppBusinessHeroClient";

export async function WhatsAppBusinessHero() {
  const t = await getTranslations("PlatformWhatsAppBusiness");

  return (
    <WhatsAppBusinessHeroClient
      badge={t("hero.badge")}
      titleLine1={t("hero.titleLine1")}
      titleLine2={t("hero.titleLine2")}
      description={t("hero.description")}
      descriptionPhone={t("hero.descriptionPhone")}
      trust={
        <HeroTrust className="home-hero__trust max-w-none flex-row flex-nowrap items-center justify-center" />
      }
    />
  );
}
