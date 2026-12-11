import { getLocale, getTranslations } from "next-intl/server";
import { BlogCategoryNav } from "@/components/resources/blog/BlogCategoryNav";
import { BlogEmpty } from "@/components/resources/blog/BlogEmpty";
import { BlogPagination } from "@/components/resources/blog/BlogPagination";
import { BlogPostCard } from "@/components/resources/blog/BlogPostCard";
import { Container } from "@/components/layout/Container";
import type { Locale } from "@/i18n/routing";
import {
  getFeaturedPosts,
  listCategories,
  listPosts,
} from "@/lib/blog/queries";
import type { BlogCategoryDetail } from "@/lib/blog/types";

type SearchParams = Promise<{ page?: string | string[] }>;

function parsePage(raw: string | string[] | undefined) {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 1;
}

type Props = {
  searchParams: SearchParams;
  category?: BlogCategoryDetail | null;
};

export async function BlogIndexFeed({
  searchParams,
  category = null,
}: Props) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("BlogPage");
  const params = await searchParams;
  const page = parsePage(params.page);
  const basePath = category
    ? `/blog/category/${category.slug}`
    : "/blog";

  const [categories, featured, list] = await Promise.all([
    listCategories(locale),
    category ? Promise.resolve([]) : getFeaturedPosts(locale),
    listPosts(locale, page, undefined, {
      categoryId: category?.id ?? null,
    }),
  ]);

  const isEmpty = list.total === 0 && featured.length === 0;

  return (
    <section className="blog-section bg-linear-to-b from-white via-slate-50/40 to-white">
      <Container>
        <div className="blog-layout">
          <aside className="blog-layout__aside">
            <BlogCategoryNav
              categories={categories}
              activeSlug={category?.slug ?? null}
            />
          </aside>

          <div className="blog-layout__main">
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
                      <p className="blog-section__eyebrow">
                        {category
                          ? t("categoryEyebrow")
                          : t("gridEyebrow")}
                      </p>
                      <h2 className="blog-section__title">
                        {category ? category.name : t("gridTitle")}
                      </h2>
                      {category?.description ? (
                        <p className="blog-section__desc">
                          {category.description}
                        </p>
                      ) : null}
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
                        basePath={basePath}
                      />
                    </>
                  ) : (
                    <BlogEmpty />
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
