import {
  CheckCircle2Icon,
  Code2Icon,
  KeyRoundIcon,
  SendIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";

const HIGHLIGHTS = [
  { key: "send" as const, Icon: SendIcon },
  { key: "auth" as const, Icon: KeyRoundIcon },
  { key: "status" as const, Icon: CheckCircle2Icon },
] as const;

const SAMPLE = `POST /v1/emails/send
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "channel_id": "64f1…",
  "to": "musteri@ornek.com",
  "subject": "Siparişiniz hazır",
  "message": "<p>Merhaba, siparişiniz hazır.</p>"
}`;

export async function RestApiSection() {
  const t = await getTranslations("PlatformOutlook.restApi");

  return (
    <section
      id="rest-api"
      className="wa-rest border-t border-line"
      aria-labelledby="ol-rest-title"
    >
      <Container className="section">
        <div className="wa-rest__layout">
          <div className="wa-rest__copy">
            <p className="wa-section-label">
              <Code2Icon />
              {t("eyebrow")}
            </p>
            <h2 id="ol-rest-title" className="heading-section mt-3 text-balance">
              {t("title")}
            </h2>
            <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>

            <div className="wa-rest__highlights">
              {HIGHLIGHTS.map(({ key, Icon }) => (
                <article key={key} className="wa-rest__highlight">
                  <span className="wa-rest__highlight-icon">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3>{t(`highlights.${key}.title`)}</h3>
                  <p>{t(`highlights.${key}.body`)}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="wa-rest__stage">
            <article className="wa-rest__panel" aria-label={t("sample.label")}>
              <header className="wa-rest__panel-head">
                <div>
                  <p className="wa-rest__kicker">{t("sample.kicker")}</p>
                  <h3 className="wa-rest__panel-title">{t("sample.title")}</h3>
                </div>
                <span className="wa-rest__method">{t("sample.method")}</span>
              </header>

              <pre className="wa-rest__code">
                <code>{SAMPLE}</code>
              </pre>

              <div className="wa-rest__response">
                <p className="wa-rest__response-label">
                  {t("sample.responseLabel")}
                </p>
                <p className="wa-rest__response-body">{t("sample.response")}</p>
              </div>
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
}
