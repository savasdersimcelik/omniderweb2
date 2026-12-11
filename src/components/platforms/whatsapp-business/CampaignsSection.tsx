import { ChartColumnIcon, CheckCircle2Icon, LayersIcon, RepeatIcon, RocketIcon, SendIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { CampaignFlowArt } from "./CampaignFlowArt";
import "./campaigns-theme.css";

const MODES = [
  { id: "onetime", Icon: SendIcon },
  { id: "recurring", Icon: RepeatIcon },
  { id: "series", Icon: LayersIcon },
] as const;

const METRICS = [
  "audience",
  "submitted",
  "delivered",
  "read",
  "failed",
  "skipped",
] as const;

const STATUSES = ["read", "delivered", "failed"] as const;
type PersonStatus = (typeof STATUSES)[number];

type Person = {
  name: string;
  status: PersonStatus;
  detail: string;
};

function isPersonStatus(value: string): value is PersonStatus {
  return STATUSES.some((status) => status === value);
}

export async function CampaignsSection() {
  const t = await getTranslations("PlatformWhatsAppBusiness.campaigns");
  const points = t.raw("analytics.points") as string[];
  const people = (t.raw("analytics.people") as Person[]).filter((person) =>
    isPersonStatus(person.status),
  );
  return (
    <section
      id="campaigns"
      className="wa-campaigns border-t border-line"
      aria-labelledby="wa-campaigns-title"
    >
      <Container className="section">
        <header className="section-intro wa-campaigns__intro">
          <div className="wa-campaigns__intro-title">
            <p className="wa-section-label">
              <RocketIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="wa-campaigns-title" className="heading-section text-balance">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="wa-campaigns__types">
          {MODES.map(({ id, Icon }) => (
            <article key={id} className="wa-campaigns__card" data-mode={id}>
              <div className="wa-campaigns__mesh" aria-hidden="true" />
              <header className="wa-campaigns__header">
                <div className="wa-campaigns__heading">
                  <Icon aria-hidden="true" />
                  <h3>{t(`modes.${id}.cardTitle`)}</h3>
                </div>
                <p>{t(`modes.${id}.cardBody`)}</p>
              </header>

              <div className="wa-campaigns__preview">
                <div className="wa-campaigns__frame">
                  <div className="wa-campaigns__sheet">
                    <p className="wa-campaigns__caption">
                      <Icon aria-hidden="true" />
                      {t(`modes.${id}.scheduleTag`)}
                    </p>
                    <p className="wa-campaigns__quote">{t(`modes.${id}.title`)}</p>
                    <div className="wa-campaigns__art">
                      <CampaignFlowArt id={id} />
                    </div>
                    {id === "onetime" ? (
                      <p className="wa-campaigns__meta">{t(`modes.${id}.selected`)}</p>
                    ) : null}
                    {id === "recurring" ? (
                      <p className="wa-campaigns__meta">{t(`modes.${id}.when`)}</p>
                    ) : null}
                    {id === "series" ? (
                      <p className="wa-campaigns__meta">{t(`modes.${id}.timingTitle`)}</p>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="wa-campaigns__split">
          <div className="wa-campaigns__copy">
            <p className="wa-section-label">
              <ChartColumnIcon aria-hidden="true" />
              {t("analytics.eyebrow")}
            </p>
            <h3 className="heading-section mt-3 text-balance">{t("analytics.title")}</h3>
            <p className="text-body mt-4 text-pretty">{t("analytics.body")}</p>
            <ul className="wa-campaigns__points">
              {points.map((point) => (
                <li key={point}>
                  <CheckCircle2Icon aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <article className="wa-campaigns__panel" aria-label={t("analytics.campaign")}>
            <header className="wa-campaigns__panel-head">
              <h4>{t("analytics.campaign")}</h4>
              <span>{t("analytics.example")}</span>
            </header>

            <dl className="wa-campaigns__metrics">
              {METRICS.map((key) => {
                const hint = t(`analytics.metrics.${key}.hint`);
                return (
                  <div key={key}>
                    <dt>{t(`analytics.metrics.${key}.label`)}</dt>
                    <dd>
                      <span className="wa-campaigns__metric-value">
                        {t(`analytics.metrics.${key}.value`)}
                      </span>
                      {hint ? <span className="wa-campaigns__metric-hint">{hint}</span> : null}
                    </dd>
                  </div>
                );
              })}
            </dl>

            <div className="wa-campaigns__breakdown">
              <div className="wa-campaigns__breakdown-head">
                <span>{t("analytics.breakdown")}</span>
                <span>{t("analytics.deliveredShare")}</span>
              </div>
              <div className="wa-campaigns__bar" aria-hidden="true">
                <span data-seg="read" />
                <span data-seg="delivered" />
                <span data-seg="failed" />
                <span data-seg="skipped" />
                <span data-seg="rest" />
              </div>
            </div>

            <ul className="wa-campaigns__people">
              {people.map((person) => (
                <li key={person.name}>
                  <div className="min-w-0">
                    <p className="wa-campaigns__person-name">{person.name}</p>
                    {person.detail ? (
                      <p className="wa-campaigns__person-detail">{person.detail}</p>
                    ) : null}
                  </div>
                  <span className="wa-campaigns__status" data-status={person.status}>
                    <i aria-hidden="true" />
                    {t(`analytics.statuses.${person.status}`)}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Container>
    </section>
  );
}

