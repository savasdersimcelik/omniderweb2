import { CheckCheckIcon, CheckIcon, FileTextIcon, LayersIcon, MapPinIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";

export async function RichMessagesSection() {
  const t = await getTranslations("PlatformWhatsAppPersonal.richMessages");

  const examples = [
    {
      id: "text",
      preview: (
        <div className="wap-rich__bubble">
          <p>{t("text.body")}</p>
          <small>{t("text.edited")} <CheckCheckIcon size={15} aria-hidden="true" /></small>
          <span className="wap-rich__reaction">{t("text.reaction")}</span>
        </div>
      ),
    },
    {
      id: "button",
      preview: (
        <div className="wap-rich__reply">
          <p>{t("button.body")}</p>
          <ul>
            {([0, 1, 2] as const).map((i) => (
              <li key={i}>
                {i === 0 && <CheckIcon size={14} aria-hidden="true" />}
                {t(`button.options.${i}`)}
              </li>
            ))}
          </ul>
          <small>{t("button.follow")}</small>
        </div>
      ),
    },
    {
      id: "document",
      preview: (
        <div className="wap-rich__attachment">
          <FileTextIcon className="wap-rich__file" size={28} aria-hidden="true" />
          <div><strong>{t("document.fileName")}</strong><small>{t("document.fileMeta")}</small></div>
        </div>
      ),
    },
    {
      id: "location",
      preview: (
        <div className="wap-rich__attachment">
          <span className="wap-rich__map" aria-hidden="true"><MapPinIcon size={26} /></span>
          <div><strong>{t("location.title")}</strong><small>{t("location.address")}</small></div>
        </div>
      ),
    },
  ] as const;

  return (
    <section id="rich-messages" className="wap-rich border-t border-line" aria-labelledby="wap-rich-title">
      <Container className="section">
        <header className="section-intro mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="wa-section-label"><LayersIcon aria-hidden="true" />{t("eyebrow")}</p>
          <h2 id="wap-rich-title" className="heading-section mt-3 text-balance">{t("title")}</h2>
          <p className="text-body mt-3 text-pretty">{t("subtitle")}</p>
        </header>
        <div className="wap-rich__grid">
          {examples.map(({ id, preview }) => (
            <article key={id} className="wap-rich__card" data-format={id}>
              <h3>{t(`labels.${id}`)}</h3>
              <p>{t(`cards.${id}`)}</p>
              <div className="wap-rich__sample">{preview}</div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
