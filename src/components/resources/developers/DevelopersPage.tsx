import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/reui/badge";
import { ApiRateLimitsSection } from "@/components/resources/api-reference/ApiRateLimitsSection";
import { API_SDKS } from "@/components/resources/api-reference/sdks";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { Link } from "@/i18n/navigation";
import "./developers.css";

const STEPS = ["token", "sdk", "request"] as const;

export async function DevelopersPage() {
  const t = await getTranslations("DevelopersPage");

  return (
    <>
      <section className="dev-hero" aria-labelledby="dev-title">
        <Container className="dev-hero__inner">
          <Badge variant="info-light" radius="full">
            {t("eyebrow")}
          </Badge>
          <h1 id="dev-title" className="dev-hero__title">
            {t("title")}
          </h1>
          <p className="dev-hero__desc">{t("description")}</p>
          <Button asChild>
            <Link href="/api-reference">{t("referenceCta")}</Link>
          </Button>
        </Container>
      </section>

      <section className="dev-section">
        <Container>
          <div className="dev-layout">
            <div className="flex flex-col gap-4">
              <h2 className="dev-kicker">{t("stepsTitle")}</h2>
              <ol className="dev-steps">
                {STEPS.map((step, index) => (
                  <li key={step} className="dev-step">
                    <span className="dev-step__index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="dev-step__title">{t(`steps.${step}.title`)}</p>
                      <p className="dev-step__body">{t(`steps.${step}.body`)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="dev-kicker">{t("sdksTitle")}</h2>
              <ul className="dev-sdks">
                {API_SDKS.map((sdk) => (
                  <li key={sdk.id}>
                    <a
                      href={sdk.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dev-sdk"
                    >
                      <img src={sdk.icon} alt="" />
                      <span className="dev-sdk__copy">
                        <span className="dev-sdk__name">
                          {t(`sdks.${sdk.id}.name`)}
                        </span>
                        <span className="dev-sdk__hint">
                          {t(`sdks.${sdk.id}.hint`)}
                        </span>
                      </span>
                      <ArrowUpRight className="size-4 shrink-0" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <ApiRateLimitsSection sectionClassName="dev-section" />
    </>
  );
}
