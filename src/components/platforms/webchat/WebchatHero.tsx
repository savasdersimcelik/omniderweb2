import { getTranslations } from "next-intl/server";
import { InboxDemo } from "@/components/platforms/shared/inbox/InboxSection";
import { PlatformOrbitHero } from "@/components/platforms/shared/PlatformOrbitHero";
import { PlatformProviderTrust } from "@/components/platforms/shared/PlatformProviderTrust";

export async function WebchatHero() {
  const t = await getTranslations("PlatformWebchat");

  return (
    <PlatformOrbitHero
      titleId="wc-hero-title"
      className="wc-hero"
      badge={t("hero.badge")}
      titleLine1={t("hero.titleLine1")}
      titleLinePhone1={t("hero.titleLinePhone1")}
      titleLinePhone2={t("hero.titleLinePhone2")}
      titleLine2={t("hero.titleLine2")}
      description={t("hero.description")}
      descriptionPhone={t("hero.descriptionPhone")}
      iconSrc="/icons/platforms/webchat.svg"
      trust={
        <PlatformProviderTrust
          iconSrc="/icons/platforms/webchat.svg"
          title={t("hero.provider.title")}
          body={t("hero.provider.body")}
          providerClassName="wc-hero__provider"
        />
      }
      demo={<InboxDemo namespace="PlatformWebchat" />}
    />
  );
}
