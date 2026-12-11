import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Badge } from "@/components/reui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import type { BlogPostCard as BlogPostCardData } from "@/lib/blog/types";

type Props = {
  post: BlogPostCardData;
  featured?: boolean;
};

function formatDate(iso: string | null, locale: Locale) {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export async function BlogPostCard({ post, featured = false }: Props) {
  const t = await getTranslations("BlogPage");
  const locale = (await getLocale()) as Locale;
  const dateLabel = formatDate(post.publishedAt, locale);
  const isLocal = post.image.url.startsWith("/");

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block h-full min-w-0"
      aria-label={post.title}
    >
      <Card
        className={cn(
          "blog-card gap-0 py-0 ring-border/15",
          featured && "blog-card--featured",
        )}
      >
        <div className="blog-card__media">
          <Image
            src={post.image.url}
            alt={post.image.alt}
            fill
            className="object-cover"
            sizes={
              featured
                ? "(max-width: 640px) 100vw, 44vw"
                : "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            }
            unoptimized={isLocal}
          />
          <div className="blog-card__media-fade" aria-hidden />

          <div className="blog-card__media-tags">
            {post.categoryName ? (
              <Badge variant="primary-light" radius="full">
                {post.categoryName}
              </Badge>
            ) : null}
            {featured ? (
              <Badge variant="default" radius="full">
                {t("featuredEyebrow")}
              </Badge>
            ) : null}
          </div>
        </div>

        <CardContent className="blog-card__body px-0">
          <div className="blog-card__copy">
            <h3 className="blog-card__title">{post.title}</h3>
            {post.excerpt ? (
              <p
                className={cn(
                  "blog-card__excerpt",
                  featured && "blog-card__excerpt--featured",
                )}
              >
                {post.excerpt}
              </p>
            ) : null}
          </div>

          <div className="blog-card__footer">
            <div className="blog-card__meta">
              {dateLabel ? (
                <time dateTime={post.publishedAt ?? undefined}>{dateLabel}</time>
              ) : null}
              {dateLabel ? <span aria-hidden>·</span> : null}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5 shrink-0" aria-hidden />
                {t("minRead", { minutes: post.readingMinutes })}
              </span>
            </div>

            <span className="blog-card__cta">
              {t("readMore")}
              <ArrowRight className="size-3.5" aria-hidden />
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
