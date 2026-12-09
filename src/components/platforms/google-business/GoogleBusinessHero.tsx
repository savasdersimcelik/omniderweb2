import { getTranslations } from "next-intl/server";
import { PlatformOrbitHero } from "@/components/platforms/shared/PlatformOrbitHero";
import { PlatformProviderTrust } from "@/components/platforms/shared/PlatformProviderTrust";

export async function GoogleBusinessHero() {
  const t = await getTranslations("PlatformGoogleBusiness");

  return (
    <PlatformOrbitHero
      titleId="gb-hero-title"
      className="gb-hero"
      badge={t("hero.badge")}
      titleLine1={t("hero.titleLine1")}
      titleLine2={t("hero.titleLine2")}
      description={t("hero.description")}
      descriptionPhone={t("hero.descriptionPhone")}
      iconSrc="/icons/platforms/google-business.png"
      trust={
        <PlatformProviderTrust
          iconSrc="/icons/platforms/google-business.png"
          title={t("hero.provider.title")}
          body={t("hero.provider.body")}
          providerClassName="gb-hero__provider"
        />
      }
    />
  );
}
