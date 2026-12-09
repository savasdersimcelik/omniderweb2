import { getTranslations } from "next-intl/server";
import { EmailInboxDemo } from "@/components/platforms/shared/email-inbox/EmailInboxSection";
import { PlatformOrbitHero } from "@/components/platforms/shared/PlatformOrbitHero";
import { PlatformProviderTrust } from "@/components/platforms/shared/PlatformProviderTrust";

export async function GmailHero() {
  const t = await getTranslations("PlatformGmail");

  return (
    <PlatformOrbitHero
      titleId="gm-hero-title"
      className="gm-hero"
      badge={t("hero.badge")}
      titleLine1={t("hero.titleLine1")}
      titleLine2={t("hero.titleLine2")}
      description={t("hero.description")}
      descriptionPhone={t("hero.descriptionPhone")}
      iconSrc="/icons/platforms/gmail.png"
      trust={
        <PlatformProviderTrust
          iconSrc="/icons/platforms/gmail.png"
          title={t("hero.provider.title")}
          body={t("hero.provider.body")}
          providerClassName="gm-hero__provider"
        />
      }
      demo={<EmailInboxDemo namespace="PlatformGmail" />}
    />
  );
}
