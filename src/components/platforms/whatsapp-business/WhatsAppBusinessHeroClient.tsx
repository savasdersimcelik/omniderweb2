"use client";

import type { ReactNode } from "react";
import { InboxDemo } from "@/components/platforms/shared/inbox/InboxSection";
import { PlatformOrbitHero } from "@/components/platforms/shared/PlatformOrbitHero";

type WhatsAppBusinessHeroClientProps = {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  titleLinePhone1?: string;
  titleLinePhone2?: string;
  description: string;
  descriptionPhone?: string;
  trust: ReactNode;
};

export function WhatsAppBusinessHeroClient({
  badge,
  titleLine1,
  titleLine2,
  titleLinePhone1,
  titleLinePhone2,
  description,
  descriptionPhone,
  trust,
}: WhatsAppBusinessHeroClientProps) {
  return (
    <PlatformOrbitHero
      titleId="wa-biz-hero-title"
      className="wa-biz-hero wa-biz-hero--orbit"
      badge={badge}
      titleLine1={titleLine1}
      titleLine2={titleLine2}
      titleLinePhone1={titleLinePhone1}
      titleLinePhone2={titleLinePhone2}
      description={description}
      descriptionPhone={descriptionPhone}
      trust={trust}
      iconSrc="/icons/platforms/whatsapp-business.png"
      demo={
        <InboxDemo
          namespace="PlatformWhatsAppBusiness"
          className="wa-biz-hero__inbox"
        />
      }
    />
  );
}
