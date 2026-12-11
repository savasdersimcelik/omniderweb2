import { BookOpen } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export async function BlogEmpty() {
  const t = await getTranslations("BlogPage");

  return (
    <div className="blog-empty ring-1 ring-border/15 rounded-xl">
      <span className="flex size-11 items-center justify-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-100">
        <BookOpen className="size-5" aria-hidden />
      </span>
      <h2 className="blog-empty__title">{t("emptyTitle")}</h2>
      <p className="blog-empty__desc">{t("emptyDescription")}</p>
      <Button asChild>
        <Link href="/contact">{t("emptyCta")}</Link>
      </Button>
    </div>
  );
}
