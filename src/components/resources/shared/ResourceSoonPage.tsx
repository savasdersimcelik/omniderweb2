import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/reui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import "./resource-soon.css";

export type ResourceSoonKey = "docs" | "api" | "developers" | "help";

type Props = {
  page: ResourceSoonKey;
};

export async function ResourceSoonPage({ page }: Props) {
  const t = await getTranslations("ResourceSoon");

  return (
    <section className="resource-soon" aria-labelledby="resource-soon-title">
      <div className="resource-soon__copy">
        <Badge variant="primary-light" radius="full">
          {t("badge")}
        </Badge>
        <h1 id="resource-soon-title" className="resource-soon__title">
          {t(`${page}.title`)}
        </h1>
        <p className="resource-soon__desc">{t(`${page}.description`)}</p>
        <div className="resource-soon__actions">
          <Button asChild>
            <Link href="/contact">{t("primaryCta")}</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/blog">{t("secondaryCta")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
