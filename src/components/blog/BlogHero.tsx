import { BookOpen } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/reui/badge";
import { Container } from "@/components/layout/Container";

export async function BlogHero() {
  const t = await getTranslations("BlogPage");

  return (
    <section className="blog-hero" aria-labelledby="blog-hero-title">
      <Container className="blog-hero__inner">
        <Badge variant="primary-light" className="gap-1.5">
          <BookOpen className="size-3.5" aria-hidden />
          {t("eyebrow")}
        </Badge>
        <h1 id="blog-hero-title" className="blog-hero__title">
          <span>{t("titleLead")}</span>{" "}
          <span className="blog-hero__title-accent">{t("titleAccent")}</span>
        </h1>
        <p className="blog-hero__desc">{t("description")}</p>
      </Container>
    </section>
  );
}
