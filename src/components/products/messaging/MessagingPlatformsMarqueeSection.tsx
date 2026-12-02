"use client";

import { MessagesSquareIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import {
  MarqueeLogoScroller,
  type MarqueeLogo,
} from "@/components/ui/marquee-logo-scroller";
import { getPlatformIconSrc } from "@/config/platforms";
import "./messaging-platforms-marquee.css";

/** Messaging channels only — no email/Gmail/Outlook. */
const MESSAGING_LOGOS = [
  {
    id: "whatsapp-business",
    gradient: { from: "#6EE7A8", via: "#25D366", to: "#128C7E" },
  },
  {
    id: "whatsapp-personal",
    gradient: { from: "#86EFAC", via: "#22C55E", to: "#166534" },
  },
  {
    id: "instagram",
    gradient: { from: "#F9A8D4", via: "#E4405F", to: "#7C3AED" },
  },
  {
    id: "messenger",
    gradient: { from: "#93C5FD", via: "#0084FF", to: "#1D4ED8" },
  },
  {
    id: "telegram",
    gradient: { from: "#7DD3FC", via: "#26A5E4", to: "#0369A1" },
  },
  {
    id: "line",
    gradient: { from: "#86EFAC", via: "#00B900", to: "#166534" },
  },
  {
    id: "webchat",
    gradient: { from: "#C7D2FE", via: "#6366F1", to: "#3730A3" },
  },
  {
    id: "sms",
    gradient: { from: "#CBD5E1", via: "#64748B", to: "#334155" },
  },
] as const;

export function MessagingPlatformsMarqueeSection() {
  const t = useTranslations("MessagingProductPage.platformsMarquee");

  const logos: MarqueeLogo[] = MESSAGING_LOGOS.flatMap((item) => {
    const src = getPlatformIconSrc(item.id);
    if (!src) return [];
    return [
      {
        src,
        alt: t(`logos.${item.id}`),
        gradient: item.gradient,
      },
    ];
  });

  return (
    <section
      id="messaging-platforms"
      className="messaging-platforms-marquee border-t border-line"
      aria-labelledby="messaging-platforms-marquee-title"
    >
      <Container className="section">
        <div className="messaging-platforms-marquee__eyebrow">
          <p className="wa-section-label text-brand-600">
            <MessagesSquareIcon aria-hidden="true" />
            {t("eyebrow")}
          </p>
        </div>
        <MarqueeLogoScroller
          id="messaging-platforms-marquee-title"
          title={t("title")}
          description={t("description")}
          logos={logos}
          speed="normal"
        />
      </Container>
    </section>
  );
}
