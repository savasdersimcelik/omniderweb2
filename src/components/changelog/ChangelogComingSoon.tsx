import { ArrowRight, Sparkles } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/reui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { Link } from "@/i18n/navigation";

export async function ChangelogComingSoon() {
  const t = await getTranslations("ChangelogPage");

  return (
    <section
      className="changelog-soon"
      aria-labelledby="changelog-soon-title"
    >
      <Container className="changelog-soon__inner">
        <div className="changelog-soon__copy">
          <Badge variant="primary-light" className="gap-1.5">
            <Sparkles className="size-3.5" aria-hidden />
            {t("soonBadge")}
          </Badge>
          <h1 id="changelog-soon-title" className="changelog-soon__title">
            {t("soonTitle")}
          </h1>
          <p className="changelog-soon__desc">{t("soonDescription")}</p>
          <div className="changelog-soon__actions">
            <Button asChild>
              <Link href="/blog">
                {t("soonPrimaryCta")}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/">{t("soonSecondaryCta")}</Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
