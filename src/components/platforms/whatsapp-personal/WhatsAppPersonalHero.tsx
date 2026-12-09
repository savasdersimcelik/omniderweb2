import { InfoIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { UserTrust } from "@/components/trust";
import { InboxDemo } from "@/components/platforms/shared/inbox/InboxSection";
import { PlatformOrbitHero } from "@/components/platforms/shared/PlatformOrbitHero";

export async function WhatsAppPersonalHero() {
  const t = await getTranslations("PlatformWhatsAppPersonal");
  const tTrust = await getTranslations("Trust");

  return (
    <PlatformOrbitHero
      titleId="wa-personal-hero-title"
      className="wa-biz-hero wa-biz-hero--orbit"
      badge={t("hero.badge")}
      titleLine1={t("hero.titleLine1")}
      titleLinePhone1={t("hero.titleLinePhone1")}
      titleLinePhone2={t("hero.titleLinePhone2")}
      titleLine2={t("hero.titleLine2")}
      description={t("hero.description")}
      descriptionPhone={t("hero.descriptionPhone")}
      iconSrc="/icons/platforms/whatsapp-personal.png"
      trust={
        <div className="wa-personal-hero__trust flex flex-row flex-wrap items-center justify-center gap-x-4 gap-y-3">
          <p className="order-1 inline-flex max-w-[min(100%,20rem)] items-center gap-2 rounded-xl border border-[color-mix(in_srgb,var(--wa-deep)_14%,transparent)] bg-[color-mix(in_srgb,var(--wa-green)_8%,white)] px-3 py-2 text-left text-sm leading-snug text-[var(--wa-deep)]">
            <InfoIcon className="size-4 shrink-0" aria-hidden />
            <span>
              <strong className="font-semibold">{t("hero.disclaimer.title")}</strong>
              {" — "}
              {t("hero.disclaimer.body")}
            </span>
          </p>
          <UserTrust
            className="order-2 shrink-0"
            rating={tTrust("rating")}
            before={tTrust("before")}
            count={tTrust("count")}
            after={tTrust("after")}
          />
        </div>
      }
      demo={<InboxDemo namespace="PlatformWhatsAppPersonal" />}
    />
  );
}
