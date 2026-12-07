import {
  ActivityIcon,
  BoxIcon,
  Code2Icon,
  KeyRoundIcon,
  Link2Icon,
  CalendarIcon,
  MailIcon,
  MessageSquareIcon,
  PhoneIcon,
  TerminalIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";

import "./rest-api-theme.css";

type ProductRestKind = "message" | "email" | "appointments" | "campaigns" | "ai-calls" | "link-shortener" | "marketplace";

type RestApiView = {
  titleId: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  sampleTitle: string;
  sampleLabel: string;
  sampleResponse: string;
  order: string;
  event: string;
  preview: string;
  recipient: string;
  subject?: string;
  message: string;
  authTitle: string;
  authBody: string;
  footer: string;
  endpoint: string;
  fields: ReadonlyArray<readonly [string, string]>;
  letter: "mail" | "message" | "calendar" | "phone" | "link";
};

function RestApiFigure({ view }: { view: RestApiView }) {
  const LetterIcon = view.letter === "mail"
    ? MailIcon
    : view.letter === "calendar"
      ? CalendarIcon
      : view.letter === "phone"
        ? PhoneIcon
        : view.letter === "link"
          ? Link2Icon
          : MessageSquareIcon;

  return (
    <section
      id="rest-api"
      className="pd-rest border-t border-line"
      aria-labelledby={view.titleId}
    >
      <Container className="section">
        <header className="section-intro pd-rest__intro">
          <div>
            <p className="wa-section-label">
              <Code2Icon aria-hidden="true" />
              {view.eyebrow}
            </p>
            <h2 id={view.titleId} className="heading-section mt-3">
              {view.title}
            </h2>
          </div>
          <p className="text-body text-pretty">{view.subtitle}</p>
        </header>

        <figure className="pd-rest__example">
          <figcaption>
            <BoxIcon aria-hidden="true" />
            {view.sampleTitle}
          </figcaption>
          <div className="pd-rest__panels">
            <div className="pd-rest__workflow">
              <div className="pd-rest__event">
                <span className="pd-rest__symbol">
                  <BoxIcon aria-hidden="true" />
                </span>
                <div>
                  <small>{view.order}</small>
                  <strong>{view.event}</strong>
                </div>
              </div>
              <div className="pd-rest__letter">
                <div className="pd-rest__letter-head">
                  <LetterIcon aria-hidden="true" />
                  {view.preview}
                </div>
                <small>{view.recipient}</small>
                {view.subject ? <strong>{view.subject}</strong> : null}
                <p>{view.message}</p>
              </div>
            </div>

            <div className="pd-rest__terminal">
              <div className="pd-rest__terminal-title">
                <TerminalIcon aria-hidden="true" />
                {view.sampleLabel}
              </div>
              <div className="pd-rest__endpoint">
                <b>POST</b>
                <code>{view.endpoint}</code>
              </div>
              <pre>
                <code>
                  <span className="pd-rest__headers">
                    {"Authorization: Bearer {access_token}\nContent-Type: application/json"}
                  </span>
                  {"\n\n{\n"}
                  {view.fields.map(([key, value], index) => (
                    <span key={key}>
                      {"  "}
                      <span className="pd-rest__key">{JSON.stringify(key)}</span>
                      {": "}
                      <span className="pd-rest__value">{JSON.stringify(value)}</span>
                      {index < view.fields.length - 1 ? ",\n" : "\n"}
                    </span>
                  ))}
                  {"}"}
                </code>
              </pre>
            </div>
          </div>

          <div className="pd-rest__footnotes">
            <div>
              <KeyRoundIcon aria-hidden="true" />
              <div>
                <h3>{view.authTitle}</h3>
                <p>{view.authBody}</p>
              </div>
            </div>
            <div>
              <ActivityIcon aria-hidden="true" />
              <div>
                <h3>{view.footer}</h3>
                <p>{view.sampleResponse}</p>
              </div>
            </div>
          </div>
        </figure>
      </Container>
    </section>
  );
}

export async function ProductRestApiSection({ kind }: { kind: ProductRestKind }) {
  if (kind === "link-shortener") {
    const t = await getTranslations("LinkShortenerProductPage.restApi");
    const message = t("example.message");
    const recipient = t("example.contact");

    return (
      <RestApiFigure
        view={{
          titleId: "link-shortener-rest-api-title",
          eyebrow: t("eyebrow"),
          title: t("title"),
          subtitle: t("subtitle"),
          sampleTitle: t("sample.title"),
          sampleLabel: t("sample.label"),
          sampleResponse: t("sample.response"),
          order: t("example.order"),
          event: t("example.event"),
          preview: t("example.preview"),
          recipient,
          message,
          authTitle: t("highlights.auth.title"),
          authBody: t("highlights.auth.body"),
          footer: t("example.footer"),
          endpoint: "/v1/links",
          letter: "link",
          fields: [
            ["long_url", "https://magaza.ornek.com/yaz"],
            ["alias", "x9k2m"],
            ["title", t("example.campaign")],
          ],
        }}
      />
    );
  }

  if (kind === "campaigns") {
    const t = await getTranslations("CampaignsProductPage.restApi");
    const message = t("example.message");
    const recipient = t("example.contact");

    return (
      <RestApiFigure
        view={{
          titleId: "campaigns-rest-api-title",
          eyebrow: t("eyebrow"),
          title: t("title"),
          subtitle: t("subtitle"),
          sampleTitle: t("sample.title"),
          sampleLabel: t("sample.label"),
          sampleResponse: t("sample.response"),
          order: t("example.order"),
          event: t("example.event"),
          preview: t("example.preview"),
          recipient,
          message,
          authTitle: t("highlights.auth.title"),
          authBody: t("highlights.auth.body"),
          footer: t("example.footer"),
          endpoint: "/campaigns",
          letter: "message",
          fields: [
            ["name", t("example.campaign")],
            ["channel_id", "{channel_id}"],
            ["campaign_type", "recurring"],
            ["recipient_type", "dynamic"],
            ["timezone", "Europe/Istanbul"],
            ["chat_assignment", "department"],
          ],
        }}
      />
    );
  }

  if (kind === "ai-calls") {
    const t = await getTranslations("AiCallsProductPage.restApi");
    const message = t("example.message");
    const recipient = t("example.contact");

    return (
      <RestApiFigure
        view={{
          titleId: "ai-calls-rest-api-title",
          eyebrow: t("eyebrow"),
          title: t("title"),
          subtitle: t("subtitle"),
          sampleTitle: t("sample.title"),
          sampleLabel: t("sample.label"),
          sampleResponse: t("sample.response"),
          order: t("example.order"),
          event: t("example.event"),
          preview: t("example.preview"),
          recipient,
          message,
          authTitle: t("highlights.auth.title"),
          authBody: t("highlights.auth.body"),
          footer: t("example.footer"),
          endpoint: "/calls",
          letter: "phone",
          fields: [
            ["direction", "inbound"],
            ["from", recipient],
            ["outcome", "booked"],
            ["summary", message],
            ["kvkk", "granted"],
          ],
        }}
      />
    );
  }

  if (kind === "appointments") {
    const t = await getTranslations("AppointmentsProductPage.restApi");
    const message = t("example.message");
    const recipient = t("example.contact");

    return (
      <RestApiFigure
        view={{
          titleId: "appointments-rest-api-title",
          eyebrow: t("eyebrow"),
          title: t("title"),
          subtitle: t("subtitle"),
          sampleTitle: t("sample.title"),
          sampleLabel: t("sample.label"),
          sampleResponse: t("sample.response"),
          order: t("example.order"),
          event: t("example.event"),
          preview: t("example.preview"),
          recipient,
          message,
          authTitle: t("highlights.auth.title"),
          authBody: t("highlights.auth.body"),
          footer: t("example.footer"),
          endpoint: "/appointments",
          letter: "calendar",
          fields: [
            ["contact_id", "{contact_id}"],
            ["starts_at", "2026-06-16T12:00:00.000Z"],
            ["title", t("example.title")],
            ["timezone", "Europe/Istanbul"],
            ["status", "confirmed"],
          ],
        }}
      />
    );
  }

  if (kind === "email") {
    const t = await getTranslations("EmailProductPage.restApi");
    const message = t("example.message");
    const recipient = "musteri@ornek.com";
    const subject = t("example.subject");

    return (
      <RestApiFigure
        view={{
          titleId: "email-rest-api-title",
          eyebrow: t("eyebrow"),
          title: t("title"),
          subtitle: t("subtitle"),
          sampleTitle: t("sample.title"),
          sampleLabel: t("sample.label"),
          sampleResponse: t("sample.response"),
          order: t("example.order"),
          event: t("example.event"),
          preview: t("example.preview"),
          recipient,
          subject,
          message,
          authTitle: t("highlights.auth.title"),
          authBody: t("highlights.auth.body"),
          footer: t("example.footer"),
          endpoint: "/v1/emails/send",
          letter: "mail",
          fields: [
            ["channel_id", "{channel_id}"],
            ["to", recipient],
            ["subject", subject],
            ["message", `<p>${message}</p>`],
          ],
        }}
      />
    );
  }

  if (kind === "marketplace") {
    const t = await getTranslations("MarketplaceProductPage.restApi");
    const message = t("example.message");
    const recipient = t("example.contact");

    return (
      <RestApiFigure
        view={{
          titleId: "marketplace-rest-api-title",
          eyebrow: t("eyebrow"),
          title: t("title"),
          subtitle: t("subtitle"),
          sampleTitle: t("sample.title"),
          sampleLabel: t("sample.label"),
          sampleResponse: t("sample.response"),
          order: t("example.order"),
          event: t("example.event"),
          preview: t("example.preview"),
          recipient,
          message,
          authTitle: t("highlights.auth.title"),
          authBody: t("highlights.auth.body"),
          footer: t("example.footer"),
          endpoint: "/v1/commerce/order-notices",
          letter: "message",
          fields: [
            ["order_number", "#TY-4920"],
            ["status", "shipped"],
            ["channel", "whatsapp_business"],
            ["customer_name", recipient],
          ],
        }}
      />
    );
  }

  const t = await getTranslations("MessagingProductPage.restApi");
  const message = t("example.message");
  const recipient = "+90 532 555 0142";

  return (
    <RestApiFigure
      view={{
        titleId: "messaging-rest-api-title",
        eyebrow: t("eyebrow"),
        title: t("title"),
        subtitle: t("subtitle"),
        sampleTitle: t("sample.title"),
        sampleLabel: t("sample.label"),
        sampleResponse: t("sample.response"),
        order: t("example.order"),
        event: t("example.event"),
        preview: t("example.preview"),
        recipient,
        message,
        authTitle: t("highlights.auth.title"),
        authBody: t("highlights.auth.body"),
        footer: t("example.footer"),
        endpoint: "/v1/conversations/send",
        letter: "message",
        fields: [
          ["channel_id", "{channel_id}"],
          ["phone", recipient.replaceAll(" ", "")],
          ["text", message],
        ],
      }}
    />
  );
}
