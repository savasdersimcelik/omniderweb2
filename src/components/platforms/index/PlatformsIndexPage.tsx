import Image from "next/image";
import { ArrowRightIcon, CheckCircle2Icon, PhoneCallIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { getPlatformIconSrc } from "@/config/platforms";
import {
  platformNavKeyBySlug,
  type PlatformPageSlug,
} from "@/config/platform-pages";
import { HeroTrust } from "@/components/trust";
import { RegisterCtaLink } from "@/components/cta";
import { DemoRequestButton } from "@/components/demo";
import {
  PlatformsDirectory,
  type PlatformSectionItem,
} from "./PlatformsDirectory";

import "./platforms-index.css";

/** Order for the index directory — matches featuredPlatforms */
const orderedSlugs: PlatformPageSlug[] = [
  "whatsapp-business",
  "whatsapp-personal",
  "instagram",
  "messenger",
  "telegram",
  "line",
  "webchat",
  "email",
  "gmail",
  "outlook",
  "google-business",
  "sms",
];

const iconIdBySlug: Record<PlatformPageSlug, string> = {
  "whatsapp-business": "whatsapp-business",
  "whatsapp-personal": "whatsapp-personal",
  instagram: "instagram",
  messenger: "messenger",
  telegram: "telegram",
  line: "line",
  webchat: "webchat",
  email: "email",
  gmail: "gmail",
  outlook: "outlook",
  "google-business": "google-business",
  sms: "sms",
};

const coverImageBySlug: Record<PlatformPageSlug, string> = {
  "whatsapp-business": "/images/platforms/whatsapp/hero-woman.jpg",
  "whatsapp-personal": "/images/platforms/whatsapp/hero-personal-v3.jpg",
  instagram: "/images/platforms/instagram/hero-woman.png",
  messenger: "/images/platforms/messenger/hero-woman.jpg",
  telegram: "/images/platforms/telegram/hero-woman.jpg",
  line: "/images/platforms/line/hero-woman.jpg",
  webchat: "/images/platforms/webchat/hero-woman.jpg",
  email: "/images/platforms/email/hero-desk.jpg",
  gmail: "/images/platforms/gmail/hero-desk.jpg",
  outlook: "/images/platforms/outlook/hero-desk.jpg",
  "google-business": "/images/platforms/google-business/hero-desk.jpg",
  sms: "/images/platforms/sms/hero-desk.jpg",
};

export async function PlatformsIndexPage() {
  const t = await getTranslations("PlatformsIndexPage");
  const tNav = await getTranslations("Nav");
  const tClosing = await getTranslations("ClosingCta");

  const heroPills = [t("heroPills.0"), t("heroPills.1"), t("heroPills.2")];

  const items: PlatformSectionItem[] = orderedSlugs.map((slug) => {
    const navKey = platformNavKeyBySlug[slug];
    return {
      slug,
      name: tNav(`items.${navKey}`),
      iconSrc: getPlatformIconSrc(iconIdBySlug[slug]),
      coverImageSrc: coverImageBySlug[slug],
      promise: t(`sections.${slug}.title`),
      desc: t(`sections.${slug}.desc`),
      cards: [1, 2, 3, 4].map((n) => ({
        title: t(`sections.${slug}.c${n}.title`),
        body: t(`sections.${slug}.c${n}.body`),
      })),
    };
  });

  const logoSet = (duplicate: boolean) =>
    orderedSlugs.map((slug) => {
      const iconSrc = getPlatformIconSrc(iconIdBySlug[slug]);
      const navKey = platformNavKeyBySlug[slug];
      return (
        <li key={`${duplicate ? "b" : "a"}-${slug}`}>
          <a
            href={`#platform-${slug}`}
            className="platforms-hero__logo"
            tabIndex={duplicate ? -1 : undefined}
          >
            {iconSrc ? (
              <Image
                src={iconSrc}
                alt=""
                width={26}
                height={26}
                className="platforms-hero__logo-mark"
                unoptimized
              />
            ) : null}
            <span>{tNav(`items.${navKey}`)}</span>
          </a>
        </li>
      );
    });

  return (
    <div className="platforms-page">
      {/* ─── Hero ─────────────────────────────────────────────────── */}
      <section className="platforms-hero" aria-labelledby="platforms-hero-title">
        <div className="platforms-hero__wash" aria-hidden />

        <div className="platforms-hero__copy">
          <span className="platforms-hero__eyebrow">{t("heroBadge")}</span>
          <div className="platforms-hero__heading">
            <h1 id="platforms-hero-title" className="platforms-hero__title">
              <span className="sr-only">
                {t("heroLine1")} {t("heroLine2")}
              </span>
              <span aria-hidden="true" className="platforms-hero__title-set platforms-hero__title-set-wide">
                <span>{t("heroLine1")}</span>
                <span className="platforms-hero__title-em">{t("heroLine2")}</span>
              </span>
              <span aria-hidden="true" className="platforms-hero__title-set platforms-hero__title-set-phone">
                <span>{t("heroLinePhone1")}</span>
                <span className="platforms-hero__title-em">{t("heroLinePhone2")}</span>
              </span>
            </h1>

            <p className="platforms-hero__desc">
              <span className="platforms-hero__desc-set-wide">
                {t("heroDescription")
                  .split("\n")
                  .filter(Boolean)
                  .map((line) => (
                    <span key={`w-${line}`} className="platforms-hero__desc-line">
                      {line}
                    </span>
                  ))}
              </span>
              <span className="platforms-hero__desc-set-phone">
                {t("heroDescriptionPhone")
                  .split("\n")
                  .filter(Boolean)
                  .map((line) => (
                    <span key={`p-${line}`} className="platforms-hero__desc-line">
                      {line}
                    </span>
                  ))}
              </span>
            </p>
          </div>

          <ul className="platforms-hero__pills">
            {heroPills.map((pill) => (
              <li key={pill} className="platforms-hero__pill">
                <CheckCircle2Icon size={14} aria-hidden />
                <span>{pill}</span>
              </li>
            ))}
          </ul>

          <div className="platforms-hero__ctas">
            <DemoRequestButton
              placement="hero-platforms"
              source="platforms-hero"
              className="platform-block__cta-secondary"
            >
              <PhoneCallIcon size={15} aria-hidden />
              {tClosing("ctaSecondary")}
            </DemoRequestButton>
            <RegisterCtaLink
              placement="hero-platforms"
              className="platform-block__cta-primary"
            >
              {tNav("startFree")}
              <ArrowRightIcon size={15} aria-hidden />
            </RegisterCtaLink>
          </div>

          <HeroTrust className="platforms-hero__trust" />
        </div>

        <div className="platforms-hero__rail">
          <div className="platforms-hero__marquee">
            <div className="platforms-hero__track">
              <ul className="platforms-hero__set">{logoSet(false)}</ul>
              <ul className="platforms-hero__set" aria-hidden inert>
                {logoSet(true)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 12 Platform Showcase Sections ────────────────────────── */}
      <PlatformsDirectory
        items={items}
        learnMoreLabel={t("learnMore")}
        callYouLabel={tClosing("ctaSecondary")}
        startFreeLabel={tNav("startFree")}
      />
    </div>
  );
}
