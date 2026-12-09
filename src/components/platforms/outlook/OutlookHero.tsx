import { getTranslations } from "next-intl/server";
import { EmailInboxDemo } from "@/components/platforms/shared/email-inbox/EmailInboxSection";
import { PlatformOrbitHero } from "@/components/platforms/shared/PlatformOrbitHero";
import { PlatformProviderTrust } from "@/components/platforms/shared/PlatformProviderTrust";

export async function OutlookHero() {
  const t = await getTranslations("PlatformOutlook");

  return (
    <PlatformOrbitHero
      titleId="ol-hero-title"
      className="ol-hero"
      badge={t("hero.badge")}
      titleLine1={t("hero.titleLine1")}
      titleLine2={t("hero.titleLine2")}
      description={t("hero.description")}
      descriptionPhone={t("hero.descriptionPhone")}
      iconSrc="/icons/platforms/outlook.png"
      trust={
        <PlatformProviderTrust
          iconSrc="/icons/platforms/outlook.png"
          title={t("hero.provider.title")}
          body={t("hero.provider.body")}
          providerClassName="ol-hero__provider"
        />
      }
      demo={<EmailInboxDemo namespace="PlatformOutlook" />}
    />
  );
}
