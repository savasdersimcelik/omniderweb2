import { FileTextIcon, LayersIcon, ListChecksIcon, MessageCircleIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { PersonalMessageArt } from "./PersonalMessageArt";

const FORMATS = [
  { id: "text", Icon: MessageCircleIcon },
  { id: "button", Icon: ListChecksIcon },
  { id: "document", Icon: FileTextIcon },
] as const;

export async function RichMessagesSection() {
  const t = await getTranslations("PlatformWhatsAppPersonal.richMessages");

  return (
    <section id="rich-messages" className="wap-rich border-t border-line" aria-labelledby="wap-rich-title">
      <Container className="section">
        <header className="section-intro mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="wa-section-label">
            <LayersIcon aria-hidden="true" />
            {t("eyebrow")}
          </p>
          <h2 id="wap-rich-title" className="heading-section mt-3 text-balance">
            {t("title")}
          </h2>
          <p className="text-body mt-3 text-pretty">{t("subtitle")}</p>
        </header>
        <div className="wap-rich__grid">
          {FORMATS.map(({ id, Icon }) => (
            <article key={id} className="wap-rich__card" data-format={id}>
              <div className="wap-rich__mesh" aria-hidden="true" />
              <header className="wap-rich__header">
                <div className="wap-rich__heading">
                  <Icon aria-hidden="true" />
                  <h3>{t(`labels.${id}`)}</h3>
                </div>
                <p>{t(`cards.${id}`)}</p>
              </header>
              <div className="wap-rich__preview">
                <div className="wap-rich__frame">
                  <div className="wap-rich__sheet">
                    <p className="wap-rich__caption">
                      <Icon aria-hidden="true" />
                      {t(`labels.${id}`)}
                    </p>
                    <p className="wap-rich__quote">
                      {id === "text" ? t("text.body") : null}
                      {id === "button" ? t("button.body") : null}
                      {id === "document" ? t("document.body") : null}
                    </p>
                    <div className="wap-rich__art">
                      <PersonalMessageArt id={id} />
                    </div>
                    {id === "text" ? (
                      <p className="wap-rich__meta">
                        {t("text.edited")} · {t("text.reaction")}
                      </p>
                    ) : null}
                    {id === "button" ? (
                      <div className="wap-rich__chips">
                        {([0, 1, 2] as const).map((index) => (
                          <span key={index} className="wap-rich__chip">
                            {t(`button.options.${index}`)}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    {id === "document" ? (
                      <p className="wap-rich__meta">
                        <strong>{t("document.fileName")}</strong>
                        <span>{t("document.fileMeta")}</span>
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
