import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { BlogHero } from "@/components/resources/blog/BlogHero";
import { BlogIndexFeed } from "@/components/resources/blog/BlogIndexFeed";
import { BlogListSkeleton } from "@/components/resources/blog/BlogListSkeleton";
import "@/components/resources/blog/blog.css";
import type { Locale } from "@/i18n/routing";
import { getCategoryBySlug } from "@/lib/blog/queries";
import { buildPageMetadata } from "@/lib/seo/metadata";

type Params = Promise<{ slug: string }>;
type SearchParams = Promise<{ page?: string | string[] }>;

/** Mongo + request-time published filter — not an instant/static route. */
export const instant = false;

export async function generateMetadata({ params }: { params: Params }) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: "BlogPage" });
  const { slug } = await params;
  const category = await getCategoryBySlug(locale, slug);

  if (!category) {
    return buildPageMetadata({
      pageKey: "blog",
      pathname: "/blog",
      locale,
    });
  }

  return buildPageMetadata({
    pageKey: "blog",
    pathname: `/blog/category/${category.slug}`,
    locale,
    title: t("categoryMetaTitle", { name: category.name }),
    description:
      category.description ||
      t("categoryMetaDescription", { name: category.name }),
  });
}

async function CategoryFeed({
  slug,
  searchParams,
}: {
  slug: string;
  searchParams: SearchParams;
}) {
  const locale = (await getLocale()) as Locale;
  const category = await getCategoryBySlug(locale, slug);
  if (!category) notFound();

  return <BlogIndexFeed searchParams={searchParams} category={category} />;
}

export default async function BlogCategoryPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { slug } = await params;

  return (
    <div className="blog-page">
      <BlogHero />
      <Suspense fallback={<BlogListSkeleton />}>
        <CategoryFeed slug={slug} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
