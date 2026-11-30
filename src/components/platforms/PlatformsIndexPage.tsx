import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { Link } from "@/i18n/navigation";
import { getPlatformIconSrc } from "@/config/platforms";
import {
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
        const name = tNav(`items.${navKey}`);
        const cards = [1, 2, 3, 4].map((n) => ({
          title: t(`sections.${slug}.c${n}.title`),
          body: t(`sections.${slug}.c${n}.body`),
        }));

        return (
          <section
            key={slug}
            data-platform={slug}
            className={`platform-section${idx % 2 === 1 ? " is-alt" : ""}`}
            aria-labelledby={`platform-${slug}`}
          >
            <Container className="platform-block">
              <div className="platform-block__head">
                <div>
                  <h2 id={`platform-${slug}`} className="platform-block__title">
                    {iconSrc ? (
                      <Image
                        src={iconSrc}
                        alt=""
                        width={28}
                        height={28}
                        className="platform-block__mark"
                        unoptimized
                      />
                    ) : null}
                    {name}
                  </h2>
                  <p className="platform-block__promise">
                    {t(`sections.${slug}.title`)}
                  </p>
                  <p className="platform-block__desc">
                    {t(`sections.${slug}.desc`)}
                  </p>
                </div>
                <Link href={`/platforms/${slug}`} className="platform-block__cta">
                  {t("learnMore")}
                  <ArrowRightIcon aria-hidden />
                </Link>
              </div>

              <ul className="platform-block__grid">
                {cards.map((card) => (
                  <li key={card.title} className="platform-block__card">
                    <h3>{card.title}</h3>
                    <p>{card.body}</p>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        );
      })}
    </div>
  );
}
