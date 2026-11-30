import Image from "next/image";
import { ArrowRightIcon, CheckIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { Link } from "@/i18n/navigation";
import { getPlatformIconSrc } from "@/config/platforms";
import {
  platformPageSlugs,
  platformNavKeyBySlug,
  type PlatformPageSlug,
} from "@/config/platform-pages";
import { HeroTrust } from "@/components/trust";

import "./platforms-index.css";

/** Order for the index grid — matches featuredPlatforms */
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
    <div>
      {/* ─── Hero ─────────────────────────────────────────────────── */}
      <section className="platforms-hero" aria-labelledby="platforms-hero-title">
        <div className="platforms-hero__wash" aria-hidden />

        <div className="platforms-hero__copy">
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

      {/* ─── Per-platform sections ────────────────────────────────── */}
      {orderedSlugs.map((slug, idx) => {
        const navKey = platformNavKeyBySlug[slug];
        const iconSrc = getPlatformIconSrc(iconIdBySlug[slug]);
        const isAlt = idx % 2 === 1;
        const isReversed = idx % 2 === 1;

        // feature keys: f1..f4
        const features: string[] = [];
        for (let i = 1; i <= 4; i++) {
          const fKey = `sections.${slug}.f${i}` as const;
          if (t.has(fKey)) features.push(t(fKey));
        }

        return (
          <section
            key={slug}
            data-platform={slug}
            className={`platform-section${isAlt ? " is-alt" : ""}`}
          >
            <Container className="section">
              <div
                className={`platform-card${isReversed ? " is-reversed" : ""}`}
              >
                <div className="platform-card__copy">
                  <p
                    className="platform-card__badge"
                    style={{ color: `var(--platform-accent)` }}
                  >
                    {iconSrc ? (
                      <Image
                        src={iconSrc}
                        alt=""
                        width={22}
                        height={22}
                        className="h-[22px] w-[22px] object-contain"
                        unoptimized
                      />
                    ) : null}
                    {tNav(`items.${navKey}`)}
                  </p>

                  <h2 className="platform-card__title">
                    {t(`sections.${slug}.title`)}
                  </h2>

                  <p className="platform-card__desc">
                    {t(`sections.${slug}.desc`)}
                  </p>

                  {features.length > 0 ? (
                    <ul className="platform-card__features">
                      {features.map((f) => (
                        <li key={f} className="platform-card__feature">
                          <CheckIcon aria-hidden />
                          {f}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <Link
                    href={`/platforms/${slug}`}
                    className="platform-card__cta"
                  >
                    {t("learnMore")}
                    <ArrowRightIcon aria-hidden />
                  </Link>
                </div>

                <div className="platform-card__visual">
                  {iconSrc ? (
                    <Image
                      src={iconSrc}
                      alt={tNav(`items.${navKey}`)}
                      width={96}
                      height={96}
                      className="platform-card__visual-icon"
                      unoptimized
                    />
                  ) : null}
                </div>
              </div>
            </Container>
          </section>
        );
      })}
    </div>
  );
}
