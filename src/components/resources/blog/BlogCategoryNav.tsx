import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { BlogCategoryNavItem } from "@/lib/blog/types";

type Props = {
  categories: BlogCategoryNavItem[];
  activeSlug?: string | null;
};

export async function BlogCategoryNav({
  categories,
  activeSlug = null,
}: Props) {
  const t = await getTranslations("BlogPage");

  if (categories.length === 0) return null;

  const isAllActive = !activeSlug;

  return (
    <nav className="blog-category-nav" aria-label={t("categories.title")}>
      <Card className="blog-category-nav__panel gap-0 py-0 ring-border/15">
        <CardContent className="flex flex-col gap-5 px-0 py-0">
          <div className="flex flex-col gap-0.5">
            <p className="blog-category-nav__eyebrow">{t("categories.title")}</p>
            <p className="blog-category-nav__subtitle">
              {t("categories.subtitle")}
            </p>
          </div>

          <ul className="blog-category-nav__list">
            <li>
              <Link
                href="/blog"
                className={cn(
                  "blog-category-nav__link",
                  isAllActive && "blog-category-nav__link--active",
                )}
                aria-current={isAllActive ? "page" : undefined}
              >
                <span>{t("categories.all")}</span>
                {isAllActive ? (
                  <ArrowRight className="size-3.5 shrink-0" aria-hidden />
                ) : null}
              </Link>
            </li>
            {categories.map((category) => {
              const isActive = activeSlug === category.slug;
              return (
                <li key={category.id}>
                  <Link
                    href={`/blog/category/${category.slug}`}
                    className={cn(
                      "blog-category-nav__link",
                      isActive && "blog-category-nav__link--active",
                    )}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span>{category.name}</span>
                    {isActive ? (
                      <ArrowRight className="size-3.5 shrink-0" aria-hidden />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </CardContent>
      </Card>
    </nav>
  );
}
