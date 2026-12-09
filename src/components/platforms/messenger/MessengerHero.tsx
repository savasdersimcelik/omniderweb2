import { getTranslations } from "next-intl/server";
import { HeroTrust } from "@/components/trust";
import { InboxDemo } from "@/components/platforms/shared/inbox/InboxSection";
import { PlatformOrbitHero } from "@/components/platforms/shared/PlatformOrbitHero";

function MessengerMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-3 text-white" aria-hidden>
      <path
        fill="currentColor"
        d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.14.26.34.27.55l.05 1.72a.75.75 0 0 0 1.05.66l1.92-.85a.9.9 0 0 1 .6-.04c.94.26 1.94.4 2.97.4 5.64 0 10-4.13 10-9.7C22 6.13 17.64 2 12 2Zm5.92 7.55-2.94 4.66a1.12 1.12 0 0 1-1.62.3l-2.34-1.76a.45.45 0 0 0-.54 0l-3.16 2.4c-.31.24-.72-.14-.5-.46l2.94-4.66a1.12 1.12 0 0 1 1.62-.3l2.34 1.76a.45.45 0 0 0 .54 0l3.16-2.4c.31-.24.72.14.5.46Z"
      />
    </svg>
  );
}

export async function MessengerHero() {
  const t = await getTranslations("PlatformMessenger");

  return (
    <PlatformOrbitHero
      titleId="ms-biz-hero-title"
      className="ms-biz-hero"
      badge={t("hero.badge")}
      titleLine1={t("hero.titleLine1")}
      titleLinePhone1={t("hero.titleLinePhone1")}
      titleLinePhone2={t("hero.titleLinePhone2")}
      titleLine2={t("hero.titleLine2")}
      description={t("hero.description")}
      descriptionPhone={t("hero.descriptionPhone")}
      icon={<MessengerMark />}
      trust={<HeroTrust className="home-hero__trust max-w-none flex-row flex-nowrap items-center justify-center" />}
      demo={<InboxDemo namespace="PlatformMessenger" />}
    />
  );
}
