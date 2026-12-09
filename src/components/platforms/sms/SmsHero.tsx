import { getTranslations } from "next-intl/server";
import { InboxDemo } from "@/components/platforms/shared/inbox/InboxSection";
import { PlatformOrbitHero } from "@/components/platforms/shared/PlatformOrbitHero";
import { PlatformProviderTrust } from "@/components/platforms/shared/PlatformProviderTrust";

export async function SmsHero() {
  const t = await getTranslations("PlatformSms");

  return (
    <PlatformOrbitHero
      titleId="sms-hero-title"
      className="sms-hero"
      badge={t("hero.badge")}
      titleLine1={t("hero.titleLine1")}
      titleLinePhone1={t("hero.titleLinePhone1")}
      titleLinePhone2={t("hero.titleLinePhone2")}
      titleLine2={t("hero.titleLine2")}
      description={t("hero.description")}
      descriptionPhone={t("hero.descriptionPhone")}
      iconSrc="/icons/platforms/sms.png"
      trust={
        <PlatformProviderTrust
          iconSrc="/icons/platforms/sms.png"
          title={t("hero.provider.title")}
          body={t("hero.provider.body")}
          providerClassName="sms-hero__provider"
        />
      }
      demo={<InboxDemo namespace="PlatformSms" />}
    />
  );
}
