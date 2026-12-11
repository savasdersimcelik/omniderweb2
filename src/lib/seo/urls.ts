import { getPathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { getSiteUrl } from "@/lib/site";

export function localizedPath(locale: Locale, href: string) {
  const pathname = getPathname({ locale, href });
  return pathname === "/" ? "" : pathname;
}

export function absoluteUrl(locale: Locale, href: string) {
  return `${getSiteUrl()}${localizedPath(locale, href)}`;
}

export function languageAlternates(href: string) {
  const languages: Record<string, string> = {};

  for (const locale of routing.locales) {
    languages[locale] = absoluteUrl(locale, href);
  }

  languages["x-default"] = absoluteUrl(routing.defaultLocale, href);

  return languages;
}

/** Per-locale hrefs (e.g. blog posts with different slugs). */
export function languageAlternatesForLocales(
  hrefByLocale: Partial<Record<Locale, string>>,
) {
  const languages: Record<string, string> = {};

  for (const locale of routing.locales) {
    const href = hrefByLocale[locale];
    if (href) {
      languages[locale] = absoluteUrl(locale, href);
    }
  }

  const defaultHref = hrefByLocale[routing.defaultLocale];
  if (defaultHref) {
    languages["x-default"] = absoluteUrl(routing.defaultLocale, defaultHref);
  } else {
    const fallbackLocale = routing.locales.find((locale) => hrefByLocale[locale]);
    if (fallbackLocale && hrefByLocale[fallbackLocale]) {
      languages["x-default"] = absoluteUrl(
        fallbackLocale,
        hrefByLocale[fallbackLocale],
      );
    }
  }

  return languages;
}
