import { getTranslations } from "next-intl/server";
import { EmailInboxDemo } from "@/components/platforms/shared/email-inbox/EmailInboxSection";
import { PlatformOrbitHero } from "@/components/platforms/shared/PlatformOrbitHero";
import { PlatformProviderTrust } from "@/components/platforms/shared/PlatformProviderTrust";

export async function EmailHero() {
  const t = await getTranslations("PlatformEmail");

  return (
    <PlatformOrbitHero
      titleId="em-hero-title"
      className="em-hero"
      badge={t("hero.badge")}
      titleLine1={t("hero.titleLine1")}
      titleLinePhone1={t("hero.titleLinePhone1")}
      titleLinePhone2={t("hero.titleLinePhone2")}
      titleLine2={t("hero.titleLine2")}
      description={t("hero.description")}
      descriptionPhone={t("hero.descriptionPhone")}
      iconSrc="/icons/platforms/email.png"
      trust={
        <PlatformProviderTrust
          iconSrc="/icons/platforms/email.png"
          title={t("hero.provider.title")}
          body={t("hero.provider.body")}
          providerClassName="em-hero__provider"
        />
      }
      demo={<EmailInboxDemo namespace="PlatformEmail" />}
    />
  );
}
