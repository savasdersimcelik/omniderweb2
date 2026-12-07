import {
  ActivityIcon,
  BoxIcon,
  Code2Icon,
  KeyRoundIcon,
  MailIcon,
  MessageSquareIcon,
  TerminalIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import "./rest-api-theme.css";

export type RestApiNamespace =
  | "PlatformWhatsAppBusiness"
  | "PlatformWhatsAppPersonal"
  | "PlatformEmail"
  | "PlatformGmail"
  | "PlatformOutlook"
  | "PlatformSms";

const CONFIG = {
  PlatformWhatsAppBusiness: { titleId: "wa-rest-title", email: false },
  PlatformWhatsAppPersonal: { titleId: "wap-rest-title", email: false },
  PlatformEmail: { titleId: "em-rest-title", email: true },
  PlatformGmail: { titleId: "gm-rest-title", email: true },
  PlatformOutlook: { titleId: "ol-rest-title", email: true },
  PlatformSms: { titleId: "sms-rest-title", email: false },
} satisfies Record<RestApiNamespace, { titleId: string; email: boolean }>;

type RestApiSectionProps = {
  namespace: RestApiNamespace;
};

export async function RestApiSection({ namespace }: RestApiSectionProps) {
  const [t, example] = await Promise.all([
    getTranslations(`${namespace}.restApi`),
    getTranslations("PlatformRestExample"),
  ]);
  const { titleId, email } = CONFIG[namespace];
  const MessageIcon = email ? MailIcon : MessageSquareIcon;
  const message = example("message");
  const recipient = email ? "alex@example.com" : "+1 202 555 0142";
  const endpoint = email ? "/v1/emails/send" : "/v1/conversations/send";
  const fields = Object.entries(email
    ? { channel_id: "{channel_id}", to: recipient, subject: example("subject"), message: `<p>${message}</p>` }
    : { channel_id: "{channel_id}", phone: recipient.replaceAll(" ", ""), text: message });

  return (
    <section id="rest-api" className="wa-rest border-t border-line" aria-labelledby={titleId}>
      <Container className="section">
        <header className="section-intro rest-intro">
          <div>
            <p className="wa-section-label"><Code2Icon aria-hidden="true" />{t("eyebrow")}</p>
            <h2 id={titleId} className="heading-section mt-3 text-balance">{t("title")}</h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <figure className="rest-example">
          <figcaption><BoxIcon aria-hidden="true" />{t("sample.title")}</figcaption>
          <div className="rest-panels">
            <div className="rest-workflow">
              <div className="rest-event">
                <span className="rest-symbol"><BoxIcon aria-hidden="true" /></span>
                <div><small>{example("order")}</small><strong>{example("event")}</strong></div>
              </div>
              <div className="rest-letter">
                <div className="rest-letter-head"><MessageIcon aria-hidden="true" />{example("preview")}</div>
                <small>{recipient}</small>
                {email && <strong>{example("subject")}</strong>}
                <p>{message}</p>
              </div>
            </div>

            <div className="rest-terminal">
              <div className="rest-terminal-title"><TerminalIcon aria-hidden="true" />{t("sample.label")}</div>
              <div className="rest-endpoint"><b>POST</b><code>{endpoint}</code></div>
              <pre><code><span className="rest-headers">{"Authorization: Bearer {access_token}\nContent-Type: application/json"}</span>{"\n\n{\n"}
                {fields.map(([key, value], index) => (
                  <span key={key}>{"  "}<span className="rest-key">{JSON.stringify(key)}</span>{": "}<span className="rest-value">{JSON.stringify(value)}</span>{index < fields.length - 1 ? ",\n" : "\n"}</span>
                ))}
                {"}"}</code></pre>
            </div>
          </div>

          <div className="rest-footnotes">
            <div><KeyRoundIcon aria-hidden="true" /><div><h3>{t("highlights.auth.title")}</h3><p>{t("highlights.auth.body")}</p></div></div>
            <div><ActivityIcon aria-hidden="true" /><div><h3>{example("footer")}</h3><p>{t("sample.response")}</p></div></div>
          </div>
        </figure>
      </Container>
    </section>
  );
}
