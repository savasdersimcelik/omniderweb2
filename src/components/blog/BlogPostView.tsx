import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getPostBySlug } from "@/lib/blog/queries";

function formatDate(iso: string | null, locale: Locale) {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export async function BlogPostView({ slug }: { slug: string }) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("BlogPostPage");
  const tList = await getTranslations("BlogPage");
  const post = await getPostBySlug(locale, slug);

  if (!post) notFound();

  const dateLabel = formatDate(post.publishedAt, locale);
  const isLocal = post.image.url.startsWith("/");
  const showCover = post.image.url !== "/logo-horizontal.png";

  return (
    <article className="blog-page blog-post">
      <Container>
        <Link href="/blog" className="blog-post__back">
          <ArrowLeft className="size-4" aria-hidden />
          {t("back")}
        </Link>

        <header className="blog-post__header">
          <div className="blog-card__meta">
            {post.categoryName ? (
              <span className="blog-card__category">{post.categoryName}</span>
            ) : null}
            {post.categoryName && dateLabel ? <span aria-hidden>·</span> : null}
            {dateLabel ? (
              <time dateTime={post.publishedAt ?? undefined}>{dateLabel}</time>
            ) : null}
            {(post.categoryName || dateLabel) && <span aria-hidden>·</span>}
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3.5 text-ink-faint" aria-hidden />
              {t("minRead", { minutes: post.readingMinutes })}
            </span>
          </div>

          <h1 className="blog-post__title">{post.title}</h1>
          {post.excerpt ? (
            <p className="blog-post__excerpt">{post.excerpt}</p>
          ) : null}
        </header>

        {showCover ? (
          <div className="blog-post__cover ring-1 ring-border/15 rounded-xl">
            <Image
              src={post.image.url}
              alt={post.image.alt || post.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 960px"
              priority
              unoptimized={isLocal}
            />
          </div>
        ) : null}

        {post.contentHtml ? (
          <div
            className="blog-post__body"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
        ) : (
          <p className="blog-post__body text-ink-subtle">
            {tList("emptyDescription")}
          </p>
        )}
      </Container>
    </article>
  );
}
