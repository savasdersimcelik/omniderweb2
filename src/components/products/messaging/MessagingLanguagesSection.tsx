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
import "./messaging-languages.css";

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

export function MessagingLanguagesSection() {
  const t = useTranslations("MessagingProductPage.languages");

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
          quote: t(`langs.${key}.ai`),
          name: t(`people.${key}.name`),
          role: t(`people.${key}.role`),
          city: t(`langs.${key}.city`),
          company: t("aiRole"),
        },
      ];
    });
  }, [t]);

  return (
    <section
      id="languages"
      className="messaging-languages border-t border-line"
      aria-labelledby="messaging-languages-title"
    >
      <Container className="section messaging-languages__shell">
        <header className="messaging-languages__header">
          <div>
            <p className="wa-section-label">
              <LanguagesIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2
              id="messaging-languages-title"
              className="heading-section mt-3 text-balance"
            >
              {t("title")}
            </h2>
          </div>
          <div>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </div>
        </header>

        <div className="messaging-languages__widget">
          <TestimonialGlobe
            className="messaging-languages__globe"
            items={items}
            autoRotate
            autoplay
            interval={3800}
            size={440}
            labels={{
              previous: t("labels.previous"),
              next: t("labels.next"),
              pin: t("labels.pin"),
            }}
          />

          <ul className="messaging-languages__hints" aria-label={t("pointsLabel")}>
            {HINTS.map(({ key, Icon }) => (
              <li key={key} className="messaging-languages__hint">
                <span className="messaging-languages__hint-icon" aria-hidden="true">
                  <Icon className="size-3.5" />
                </span>
                <span className="messaging-languages__hint-copy">
                  <span className="messaging-languages__hint-title">
                    {t(`points.${key}.title`)}
                  </span>
                  <span className="messaging-languages__hint-desc">
                    {t(`points.${key}.desc`)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
