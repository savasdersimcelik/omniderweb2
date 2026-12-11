import type { MetadataRoute } from "next";
import { sitemapRoutes } from "@/config/sitemap-routes";
import { routing, type Locale } from "@/i18n/routing";
import {
  listPublishedCategoriesForSitemap,
  listPublishedPostsForSitemap,
} from "@/lib/blog/queries";
import {
  absoluteUrl,
  languageAlternates,
  languageAlternatesForLocales,
} from "@/lib/seo/urls";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = sitemapRoutes.flatMap((route) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(locale, route.href),
      lastModified: new Date(),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages: languageAlternates(route.href),
      },
    })),
  );

  let blogEntries: MetadataRoute.Sitemap = [];

  try {
    const [posts, categories] = await Promise.all([
      listPublishedPostsForSitemap(),
      listPublishedCategoriesForSitemap(),
    ]);

    const postEntries = posts.flatMap((post) => {
      const hrefByLocale: Partial<Record<Locale, string>> = {};
      for (const locale of routing.locales) {
        const slug = post.slugs[locale];
        if (slug) hrefByLocale[locale] = `/blog/${slug}`;
      }

      const locales = routing.locales.filter((locale) => hrefByLocale[locale]);
      if (locales.length === 0) return [];

      const lastModified = post.publishedAt
        ? new Date(post.publishedAt)
        : new Date();

      return locales.map((locale) => ({
        url: absoluteUrl(locale, hrefByLocale[locale]!),
        lastModified,
        changeFrequency: "weekly" as const,
        priority: 0.7,
        alternates: {
          languages: languageAlternatesForLocales(hrefByLocale),
        },
      }));
    });

    const categoryEntries = categories.flatMap((category) => {
      const hrefByLocale: Partial<Record<Locale, string>> = {};
      for (const locale of routing.locales) {
        const slug = category.slugs[locale];
        if (slug) hrefByLocale[locale] = `/blog/category/${slug}`;
      }

      const locales = routing.locales.filter((locale) => hrefByLocale[locale]);
      if (locales.length === 0) return [];

      return locales.map((locale) => ({
        url: absoluteUrl(locale, hrefByLocale[locale]!),
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.65,
        alternates: {
          languages: languageAlternatesForLocales(hrefByLocale),
        },
      }));
    });

    blogEntries = [...categoryEntries, ...postEntries];
  } catch {
    // Keep static sitemap if Mongo is unreachable during generation.
    blogEntries = [];
  }

  return [...staticEntries, ...blogEntries];
}
