import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/reui/badge";
import { ApiRateLimitsSection } from "@/components/resources/api-reference/ApiRateLimitsSection";
import { API_SDKS } from "@/components/resources/api-reference/sdks";
import { Container } from "@/components/layout/Container";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link } from "@/i18n/navigation";
import "./api-reference.css";

export async function ApiReferencePage() {
  const t = await getTranslations("ApiReferencePage");

  return (
    <>
      <section className="api-ref-hero" aria-labelledby="api-ref-title">
        <Container className="api-ref-hero__inner">
          <Badge variant="primary-light" radius="full">
            {t("eyebrow")}
          </Badge>
          <h1 id="api-ref-title" className="api-ref-hero__title">
            {t("title")}
          </h1>
          <p className="api-ref-hero__desc">{t("description")}</p>
        </Container>
      </section>

      <section className="api-ref-section" aria-label={t("sdksLabel")}>
        <Container>
          <div className="api-ref-grid">
            <Link
              href="/api-reference/rest"
              className="api-ref-card api-ref-card--rest"
            >
              <Card className="gap-4 transition-colors hover:bg-muted/40">
                <CardHeader>
                  <div className="flex items-center justify-between gap-4">
                    <span className="api-ref-logo">
                      <img src="/icons/sdks/rest.svg" alt="" />
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <CardTitle>{t("restCard.title")}</CardTitle>
                      <CardDescription>
                        {t("restCard.description")}
                      </CardDescription>
                    </div>
                    <ArrowRight
                      className="size-4 shrink-0 text-muted-foreground"
                      aria-hidden
                    />
                  </div>
                </CardHeader>
                <CardFooter className="text-base font-medium text-foreground">
                  {t("restCard.open")}
                </CardFooter>
              </Card>
            </Link>

            {API_SDKS.map((sdk) => (
              <a
                key={sdk.id}
                href={sdk.href}
                target="_blank"
                rel="noopener noreferrer"
                className="api-ref-card"
              >
                <Card className="gap-4 transition-colors hover:bg-muted/40">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-3">
                      <span className="api-ref-logo">
                        <img src={sdk.icon} alt="" />
                      </span>
                      <ArrowUpRight
                        className="size-4 text-muted-foreground"
                        aria-hidden
                      />
                    </div>
                    <CardTitle>{t(`sdks.${sdk.id}.name`)}</CardTitle>
                    <CardDescription>
                      {t(`sdks.${sdk.id}.description`)}
                    </CardDescription>
                  </CardHeader>
                  <CardFooter className="text-base font-medium text-foreground">
                    {t("open")}
                  </CardFooter>
                </Card>
              </a>
            ))}
          </div>
        </Container>
      </section>

      <ApiRateLimitsSection sectionClassName="api-ref-section" />
    </>
  );
}
