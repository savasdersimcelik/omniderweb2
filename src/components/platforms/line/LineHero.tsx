import { getTranslations } from "next-intl/server";
import { InboxDemo } from "@/components/platforms/shared/inbox/InboxSection";
import { PlatformOrbitHero } from "@/components/platforms/shared/PlatformOrbitHero";
import { PlatformProviderTrust } from "@/components/platforms/shared/PlatformProviderTrust";

export async function LineHero() {
  const t = await getTranslations("PlatformLine");

  return (
    <PlatformOrbitHero
      titleId="ln-hero-title"
      className="ln-hero"
      badge={t("hero.badge")}
      titleLine1={t("hero.titleLine1")}
      titleLinePhone1={t("hero.titleLinePhone1")}
      titleLinePhone2={t("hero.titleLinePhone2")}
      titleLine2={t("hero.titleLine2")}
      description={t("hero.description")}
      descriptionPhone={t("hero.descriptionPhone")}
      iconSrc="/icons/platforms/line.png"
      trust={
        <PlatformProviderTrust
          iconSrc="/icons/platforms/line.png"
          title={t("hero.provider.title")}
          body={t("hero.provider.body")}
          providerClassName="ln-hero__provider"
        />
      }
      demo={<InboxDemo namespace="PlatformLine" />}
    />
  );
}
