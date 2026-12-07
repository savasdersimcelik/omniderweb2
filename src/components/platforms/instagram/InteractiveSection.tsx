import { GalleryHorizontalEndIcon, HeadphonesIcon, Link2Icon, MessageCircleIcon, MessagesSquareIcon, SendIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";

const formats = [
  { key: "ice", icon: MessagesSquareIcon },
  { key: "quick", icon: MessageCircleIcon },
  { key: "card", icon: GalleryHorizontalEndIcon },
] as const;

export async function InteractiveSection() {
  const t = await getTranslations("PlatformInstagram.interactive");

  return (
    <section id="interactive" className="ig-direct border-t border-line" aria-labelledby="ig-interactive-title">
      <Container className="section">
        <header className="section-intro mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="wa-section-label"><MessageCircleIcon aria-hidden="true" />{t("eyebrow")}</p>
          <h2 id="ig-interactive-title" className="heading-section mt-3 text-balance">{t("title")}</h2>
          <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>
        </header>

        <div className="ig-direct__layout">
          <dl className="ig-direct__formats">
            {formats.map(({ key, icon: Icon }) => (
              <div key={key}>
                <dt><Icon size={20} aria-hidden="true" />{t(`tabs.${key}`)}</dt>
                <dd>{t(`cards.${key}`)}</dd>
              </div>
            ))}
          </dl>

          <div className="ig-direct__stage">
            <figure className="ig-direct__chat">
              <figcaption>
                <SendIcon size={20} aria-hidden="true" />
                <strong>Instagram Direct</strong>
                <span>{t("preview")}</span>
              </figcaption>
              <div className="ig-direct__thread">
                <p className="ig-direct__customer">{t("ice.question")}</p>
                <p className="ig-direct__message">{t("quick.prompt")}</p>
                <ul className="ig-direct__options">
                  {([0, 1, 2] as const).map((index) => (
                    <li key={index}>{t(`quick.options.${index}`)}</li>
                  ))}
                </ul>
                <p className="ig-direct__customer">{t("quick.options.0")}</p>
                <div className="ig-direct__product">
                  <div className="ig-direct__product-media" aria-hidden="true">
                    <HeadphonesIcon size={42} strokeWidth={1.4} />
                  </div>
                  <div>
                    <strong>{t("card.title")}</strong>
                    <p>{t("card.subtitle")}</p>
                    <small><Link2Icon size={13} aria-hidden="true" />{t("card.previewTitle")}</small>
                  </div>
                </div>
              </div>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  );
}
