"use client";

import { useMemo, type ComponentType } from "react";
import {
  BotIcon,
  LanguagesIcon,
  MessageCircleIcon,
  ScanSearchIcon,
  WaypointsIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import {
  TestimonialGlobe,
  type GlobeTestimonial,
} from "@/components/ui/testimonial-globe";
import { MESSAGING_LANGUAGE_GLOBE_ITEMS } from "@/components/ui/testimonial-globe-demo-data";

import "./languages-theme.css";

type ProductLanguageKind = "message" | "email" | "comments" | "appointments" | "campaigns" | "ai-calls" | "link-shortener" | "marketplace";



/** East → west pin order for smoother autoplay turns. */
const LANG_ORDER = [
  "ja",
  "zh",
  "kz",
  "uz",
  "ar",
  "ru",
  "eg",
  "tr",
  "ke",
  "za",
  "ng",
  "de",
  "it",
  "fr",
  "es",
  "pt",
  "br",
  "en",
  "mx",
] as const;

const HINTS = [
  { key: "detect", Icon: ScanSearchIcon },
  { key: "match", Icon: MessageCircleIcon },
  { key: "noSwitch", Icon: BotIcon },
  { key: "channels", Icon: WaypointsIcon },
] as const satisfies ReadonlyArray<{
  key: "detect" | "match" | "noSwitch" | "channels";
  Icon: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }>;
}>;

export function ProductLanguagesSection({ kind }: { kind: ProductLanguageKind }) {
  const messaging = useTranslations("MessagingProductPage.languages");
  const email = useTranslations("EmailProductPage.languages");
  const comments = useTranslations("CommentsProductPage.languages");
  const appointments = useTranslations("AppointmentsProductPage.languages");
  const campaigns = useTranslations("CampaignsProductPage.languages");
  const aiCalls = useTranslations("AiCallsProductPage.languages");
  const linkShortener = useTranslations("LinkShortenerProductPage.languages");
  const marketplace = useTranslations("MarketplaceProductPage.languages");
  const t = kind === "email"
    ? email
    : kind === "comments"
      ? comments
      : kind === "appointments"
        ? appointments
        : kind === "campaigns"
          ? campaigns
          : kind === "ai-calls"
            ? aiCalls
            : kind === "link-shortener"
              ? linkShortener
              : kind === "marketplace"
                ? marketplace
                : messaging;
  const titleId = kind === "email"
    ? "email-languages-title"
    : kind === "comments"
      ? "comments-languages-title"
      : kind === "appointments"
        ? "appointments-languages-title"
        : kind === "campaigns"
          ? "campaigns-languages-title"
          : kind === "ai-calls"
            ? "ai-calls-languages-title"
            : kind === "link-shortener"
              ? "link-shortener-languages-title"
              : kind === "marketplace"
                ? "marketplace-languages-title"
                : "messaging-languages-title";

  const items = useMemo<GlobeTestimonial[]>(() => {
    const byId = new Map(
      MESSAGING_LANGUAGE_GLOBE_ITEMS.map((item) => [item.id, item]),
    );

    return LANG_ORDER.flatMap((key) => {
      const base = byId.get(key);
      if (!base) return [];
      return [
        {
          ...base,
          quote: messaging(`langs.${key}.ai`),
          name: messaging(`people.${key}.name`),
          role: messaging(`people.${key}.role`),
          city: messaging(`langs.${key}.city`),
          company: messaging("aiRole"),
        },
      ];
    });
  }, [messaging]);

  return (
    <section
      id="languages"
      className="pd-lang border-t border-line"
      aria-labelledby={titleId}
    >
      <Container className="section pd-lang__shell">
        <header className="section-intro pd-lang__header">
          <div>
            <p className="wa-section-label">
              <LanguagesIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id={titleId} className="heading-section mt-3">
              {t("title")}
            </h2>
          </div>
          <div>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </div>
        </header>

        <div className="pd-lang__widget">
          <TestimonialGlobe
            className="pd-lang__globe"
            items={items}
            autoRotate
            autoplay
            interval={3800}
            size={440}
            labels={{
              previous: messaging("labels.previous"),
              next: messaging("labels.next"),
              pin: messaging("labels.pin"),
            }}
          />

          <ul className="pd-lang__hints" aria-label={t("pointsLabel")}>
            {HINTS.map(({ key, Icon }) => (
              <li key={key} className="pd-lang__hint">
                <span className="pd-lang__hint-icon" aria-hidden="true">
                  <Icon className="size-3.5" />
                </span>
                <span className="pd-lang__hint-copy">
                  <span className="pd-lang__hint-title">{t(`points.${key}.title`)}</span>
                  <span className="pd-lang__hint-desc">{t(`points.${key}.desc`)}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

