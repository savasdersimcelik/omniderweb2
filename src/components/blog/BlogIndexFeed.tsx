import { getLocale, getTranslations } from "next-intl/server";
import { BlogEmpty } from "@/components/blog/BlogEmpty";
import { BlogPagination } from "@/components/blog/BlogPagination";
import { BlogPostCard } from "@/components/blog/BlogPostCard";
import { Container } from "@/components/layout/Container";
import type { Locale } from "@/i18n/routing";
import { getFeaturedPosts, listPosts } from "@/lib/blog/queries";

type SearchParams = Promise<{ page?: string | string[] }>;

function parsePage(raw: string | string[] | undefined) {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 1;
}

export async function BlogIndexFeed({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("BlogPage");
  const params = await searchParams;
  const page = parsePage(params.page);

  const [featured, list] = await Promise.all([
    getFeaturedPosts(locale),
    listPosts(locale, page),
  ]);

  const isEmpty = list.total === 0 && featured.length === 0;

  return (
    <section className="blog-section bg-linear-to-b from-white via-slate-50/40 to-white">
      <Container>
        {isEmpty ? (
          <BlogEmpty />
        ) : (
          <>
            {featured.length > 0 ? (
              <div className="blog-featured">
                <div className="blog-section__head">
                  <div>
                    <p className="blog-section__eyebrow">
                      {t("featuredEyebrow")}
                    </p>
                    <h2 className="blog-section__title">
                      {t("featuredTitle")}
                    </h2>
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  {featured.map((post) => (
                    <BlogPostCard key={post.id} post={post} featured />
                  ))}
                </div>
              </div>
            ) : null}

            <div>
              <div className="blog-section__head">
                <div>
                  <p className="blog-section__eyebrow">{t("gridEyebrow")}</p>
                  <h2 className="blog-section__title">{t("gridTitle")}</h2>
                </div>
                {list.total > 0 ? (
                  <p className="blog-section__meta">
                    {t("postsCount", { count: list.total })}
                  </p>
                ) : null}
              </div>

              {list.items.length > 0 ? (
                <>
                  <div className="blog-grid">
                    {list.items.map((post) => (
                      <BlogPostCard key={post.id} post={post} />
                    ))}
                  </div>
                  <BlogPagination
                    page={list.page}
                    totalPages={list.totalPages}
                  />
                </>
              ) : (
                <BlogEmpty />
              )}
            </div>
          </>
        )}
      </Container>
    </section>
  );
}
