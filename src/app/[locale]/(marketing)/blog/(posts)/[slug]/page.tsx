import { Suspense } from "react";
import { getLocale } from "next-intl/server";
import { BlogPostSkeleton } from "@/components/resources/blog/BlogListSkeleton";
import { BlogPostView } from "@/components/resources/blog/BlogPostView";
import "@/components/resources/blog/blog.css";
import type { Locale } from "@/i18n/routing";
import { getPostBySlug } from "@/lib/blog/queries";
import { buildPageMetadata } from "@/lib/seo/metadata";

type Params = Promise<{ slug: string }>;

/** Mongo + request-time published filter — not an instant/static route. */
export const instant = false;

export async function generateMetadata({ params }: { params: Params }) {
  const locale = (await getLocale()) as Locale;
  const { slug } = await params;
  const post = await getPostBySlug(locale, slug);

  if (!post) {
    return buildPageMetadata({
      pageKey: "blog",
      pathname: "/blog",
      locale,
    });
  }

  return buildPageMetadata({
    pageKey: "blog",
    pathname: `/blog/${post.slug}`,
    locale,
    type: "article",
    title: post.seo.title || post.title,
    description: post.seo.description || post.excerpt || undefined,
    image: post.image.url,
  });
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;

  return (
    <Suspense fallback={<BlogPostSkeleton />}>
      <BlogPostView slug={slug} />
    </Suspense>
  );
}
