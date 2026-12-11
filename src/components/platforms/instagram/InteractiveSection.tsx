import { GalleryHorizontalEndIcon, MessageCircleIcon, MessagesSquareIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { InstagramDirectArt } from "./InstagramDirectArt";

const FORMATS = [
  { id: "ice", Icon: MessagesSquareIcon },
  { id: "quick", Icon: MessageCircleIcon },
  { id: "card", Icon: GalleryHorizontalEndIcon },
] as const;

export async function InteractiveSection() {
  const t = await getTranslations("PlatformInstagram.interactive");

  return (
    <section id="interactive" className="ig-direct border-t border-line" aria-labelledby="ig-interactive-title">
      <Container className="section">
        <header className="section-intro mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="wa-section-label">
            <MessageCircleIcon aria-hidden="true" />
            {t("eyebrow")}
          </p>
          <h2 id="ig-interactive-title" className="heading-section mt-3 text-balance">
            {t("title")}
          </h2>
          <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>
        </header>

        <div className="ig-direct__grid">
          {FORMATS.map(({ id, Icon }) => (
            <article key={id} className="ig-direct__card" data-format={id}>
              <div className="ig-direct__mesh" aria-hidden="true" />
              <header className="ig-direct__header">
                <div className="ig-direct__heading">
                  <Icon aria-hidden="true" />
                  <h3>{t(`tabs.${id}`)}</h3>
                </div>
                <p>{t(`cards.${id}`)}</p>
              </header>
              <div className="ig-direct__preview">
                <div className="ig-direct__frame">
                  <div className="ig-direct__sheet">
                    <p className="ig-direct__caption">
                      <Icon aria-hidden="true" />
                      {t(`tabs.${id}`)}
                    </p>
                    <p className="ig-direct__quote">
                      {id === "ice" ? t("ice.question") : null}
                      {id === "quick" ? t("quick.prompt") : null}
                      {id === "card" ? t("card.title") : null}
                    </p>
                    <div className="ig-direct__art">
                      <InstagramDirectArt id={id} />
                    </div>
                    {id === "quick" ? (
                      <div className="ig-direct__chips">
                        {([0, 1, 2] as const).map((index) => (
                          <span key={index} className="ig-direct__chip">
                            {t(`quick.options.${index}`)}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    {id === "card" ? (
                      <p className="ig-direct__meta">
                        <strong>{t("card.subtitle")}</strong>
                        <span>{t("card.previewTitle")}</span>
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
