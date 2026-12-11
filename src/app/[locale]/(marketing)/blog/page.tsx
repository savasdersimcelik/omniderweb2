import { Suspense } from "react";
import { getLocale } from "next-intl/server";
import { BlogHero } from "@/components/resources/blog/BlogHero";
import { BlogIndexFeed } from "@/components/resources/blog/BlogIndexFeed";
import { BlogListSkeleton } from "@/components/resources/blog/BlogListSkeleton";
import "@/components/resources/blog/blog.css";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo/metadata";

type SearchParams = Promise<{ page?: string | string[] }>;

/** Mongo + request-time published filter — not an instant/static route. */
export const instant = false;

export async function generateMetadata() {
  const locale = (await getLocale()) as Locale;

  return buildPageMetadata({
    pageKey: "blog",
    pathname: "/blog",
    locale,
  });
}

export default function BlogIndexPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <div className="blog-page">
      <BlogHero />
      <Suspense fallback={<BlogListSkeleton />}>
        <BlogIndexFeed searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
