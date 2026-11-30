import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getPlatformIconSrc } from "@/config/platforms";
import {
  platformNavKeyBySlug,
  type PlatformPageSlug,
} from "@/config/platform-pages";
import { HeroTrust } from "@/components/trust";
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

export async function PlatformsIndexPage() {
  const t = await getTranslations("PlatformsIndexPage");
  const tNav = await getTranslations("Nav");
  const tClosing = await getTranslations("ClosingCta");

  const items: PlatformSectionItem[] = orderedSlugs.map((slug) => {
    const navKey = platformNavKeyBySlug[slug];
    return {
      slug,
      name: tNav(`items.${navKey}`),
      iconSrc: getPlatformIconSrc(iconIdBySlug[slug]),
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
          <Link
            href={`/platforms/${slug}`}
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
          </Link>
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
          <h1 id="platforms-hero-title" className="platforms-hero__title">
            <span>{t("heroLine1")}</span>
            <span className="platforms-hero__title-em">{t("heroLine2")}</span>
          </h1>

          <p className="platforms-hero__desc">{t("heroDescription")}</p>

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
