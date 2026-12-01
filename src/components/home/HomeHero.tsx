"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { useDemoModal } from "@/components/demo";
import { useRouter } from "@/i18n/navigation";
import {
  ColdEmailCrowdHero,
  type Reach,
} from "@/components/ui/cold-email-crowd-hero";

export function HomeHero() {
  const t = useTranslations("HomePage.crowdHero");
  const { openDemo } = useDemoModal();
  const router = useRouter();

  const data = useMemo(
    () => (t.raw("reaches") as Reach[]) ?? [],
    [t],
  );

  const title = useMemo(
    () => ({
      phrase1: t.raw("title.phrase1") as string[],
      phrase2: t.raw("title.phrase2") as string[],
      phrase2Emphasized: true,
    }),
    [t],
  );

  return (
    <ColdEmailCrowdHero
      brand="Omnider"
      markSrc="/icons/icon-192.png"
      title={title}
      lead={t("lead")}
      primaryCta={{
        label: t("ctaPrimary"),
        href: "#demo",
        onClick: (event) => {
          event.preventDefault();
          openDemo("home-hero");
        },
      }}
      secondaryCta={{
        label: t("ctaSecondary"),
        href: "/messaging",
        onClick: (event) => {
          event.preventDefault();
          router.push("/messaging");
        },
      }}
      data={data}
    />
  );
}
