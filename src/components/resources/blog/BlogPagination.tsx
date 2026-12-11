import { ChevronLeft, ChevronRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

type Props = {
  page: number;
  totalPages: number;
  /** Base path without page query — `/blog` or `/blog/category/slug` */
  basePath?: string;
};

export async function BlogPagination({
  page,
  totalPages,
  basePath = "/blog",
}: Props) {
  const t = await getTranslations("BlogPage");

  if (totalPages <= 1) return null;

  const prevHref = page <= 2 ? basePath : `${basePath}?page=${page - 1}`;
  const nextHref = `${basePath}?page=${page + 1}`;

  return (
    <nav
      className="blog-pagination"
      aria-label={t("pageLabel", { page, total: totalPages })}
    >
      <p className="text-sm font-medium text-ink-subtle">
        {t("pageLabel", { page, total: totalPages })}
      </p>
      <div className="flex items-center gap-2">
        {page > 1 ? (
          <Button variant="outline" asChild>
            <Link href={prevHref}>
              <ChevronLeft className="size-4" aria-hidden />
              {t("prev")}
            </Link>
          </Button>
        ) : (
          <Button variant="outline" disabled>
            <ChevronLeft className="size-4" aria-hidden />
            {t("prev")}
          </Button>
        )}
        {page < totalPages ? (
          <Button variant="outline" asChild>
            <Link href={nextHref}>
              {t("next")}
              <ChevronRight className="size-4" aria-hidden />
            </Link>
          </Button>
        ) : (
          <Button variant="outline" disabled>
            {t("next")}
            <ChevronRight className="size-4" aria-hidden />
          </Button>
        )}
      </div>
    </nav>
  );
}
