import {
  CalendarClockIcon,
  ChartColumnIcon,
  CheckCircle2Icon,
  MegaphoneIcon,
  RepeatIcon,
  SendIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { MessagingCampaignArt } from "./MessagingCampaignArt";

import "./messaging-panels.css";

const MODES = [
  { id: "once", Icon: SendIcon },
  { id: "recurring", Icon: RepeatIcon },
  { id: "scheduled", Icon: CalendarClockIcon },
] as const;

const METRICS = ["audience", "submitted", "delivered", "read", "failed", "skipped"] as const;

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

export async function MessagingCampaignSection() {
  const t = await getTranslations("MessagingProductPage.campaign");
  const points = t.raw("analytics.points") as string[];
  const people = (t.raw("analytics.people") as Person[]).filter((person) =>
    isPersonStatus(person.status),
  );

  return (
    <section
      id="messaging-campaigns"
      className="mp-panel mp-campaigns border-t border-line"
      aria-labelledby="messaging-campaigns-title"
    >
      <Container className="section">
        <header className="section-intro mp-campaigns__intro">
          <div className="mp-campaigns__intro-title">
            <p className="wa-section-label">
              <MegaphoneIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="messaging-campaigns-title" className="heading-section text-balance">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="mp-campaigns__types">
          {MODES.map(({ id, Icon }) => (
            <article key={id} className="mp-campaigns__card" data-mode={id}>
              <div className="mp-campaigns__mesh" aria-hidden="true" />
              <header className="mp-campaigns__header">
                <div className="mp-campaigns__heading">
                  <Icon aria-hidden="true" />
                  <h3>{t(`modes.${id}.title`)}</h3>
                </div>
                <p>{t(`modes.${id}.body`)}</p>
              </header>

              <div className="mp-campaigns__preview">
                <div className="mp-campaigns__frame">
                  <div className="mp-campaigns__sheet">
                    <p className="mp-campaigns__caption">
                      <Icon aria-hidden="true" />
                      {t(`modes.${id}.tag`)}
                    </p>
                    <p className="mp-campaigns__quote">{t(`modes.${id}.quote`)}</p>
                    <div className="mp-campaigns__art">
                      <MessagingCampaignArt id={id} />
                    </div>
                    <p className="mp-campaigns__meta">{t(`modes.${id}.meta`)}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mp-campaigns__split">
          <div className="mp-campaigns__copy">
            <p className="wa-section-label">
              <ChartColumnIcon aria-hidden="true" />
              {t("analytics.eyebrow")}
            </p>
            <h3 className="heading-section mt-3 text-balance">{t("analytics.title")}</h3>
            <p className="text-body mt-4 text-pretty">{t("analytics.body")}</p>
            <ul className="mp-campaigns__points">
              {points.map((point) => (
                <li key={point}>
                  <CheckCircle2Icon aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <article className="mp-campaigns__panel" aria-label={t("analytics.campaign")}>
            <header className="mp-campaigns__panel-head">
              <h4>{t("analytics.campaign")}</h4>
              <span>{t("analytics.example")}</span>
            </header>

            <dl className="mp-campaigns__metrics">
              {METRICS.map((key) => {
                const hint = t(`analytics.metrics.${key}.hint`);
                return (
                  <div key={key}>
                    <dt>{t(`analytics.metrics.${key}.label`)}</dt>
                    <dd>
                      <span className="mp-campaigns__metric-value">
                        {t(`analytics.metrics.${key}.value`)}
                      </span>
                      {hint ? <span className="mp-campaigns__metric-hint">{hint}</span> : null}
                    </dd>
                  </div>
                );
              })}
            </dl>

            <div className="mp-campaigns__breakdown">
              <div className="mp-campaigns__breakdown-head">
                <span>{t("analytics.breakdown")}</span>
                <span>{t("analytics.deliveredShare")}</span>
              </div>
              <div className="mp-campaigns__bar" aria-hidden="true">
                <span data-seg="read" />
                <span data-seg="delivered" />
                <span data-seg="failed" />
                <span data-seg="skipped" />
              </div>
            </div>

            <ul className="mp-campaigns__people">
              {people.map((person) => (
                <li key={person.name}>
                  <div className="min-w-0">
                    <p className="mp-campaigns__person-name">{person.name}</p>
                    {person.detail ? (
                      <p className="mp-campaigns__person-detail">{person.detail}</p>
                    ) : null}
                  </div>
                  <span className="mp-campaigns__status" data-status={person.status}>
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
