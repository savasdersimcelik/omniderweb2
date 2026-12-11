import { LayoutListIcon, MapPinIcon, MessagesSquareIcon, ShoppingBagIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { MessageKindArt } from "./MessageKindArt";

import "./messaging-panels.css";

const MODES = [
  { id: "replies", Icon: MessagesSquareIcon },
  { id: "catalog", Icon: ShoppingBagIcon },
  { id: "location", Icon: MapPinIcon },
] as const;

export async function MessagingRichInteractiveSection() {
  const t = await getTranslations("MessagingProductPage.interactive");

  return (
    <section
      id="messaging-interactive"
      className="mp-panel border-t border-line"
      aria-labelledby="messaging-interactive-title"
    >
      <Container className="section">
        <header className="section-intro mp-panel__header">
          <div>
            <p className="wa-section-label">
              <LayoutListIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2
              id="messaging-interactive-title"
              className="heading-section mp-panel__title mt-3"
            >
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="mp-rich">
          {MODES.map(({ id, Icon }) => (
            <article key={id} className="mp-rich__card" data-mode={id}>
              <div className="mp-rich__mesh" aria-hidden="true" />
              <header className="mp-rich__header">
                <div className="mp-rich__heading">
                  <Icon aria-hidden="true" />
                  <h3>{t(`${id}.title`)}</h3>
                </div>
                <p>{t(`${id}.body`)}</p>
              </header>

              <div className="mp-rich__preview">
                <div className="mp-rich__frame">
                  <div className="mp-rich__sheet">
                    <p className="mp-rich__caption">
                      <Icon aria-hidden="true" />
                      {t(`modes.${id}`)}
                    </p>
                    <p className="mp-rich__quote">
                      {id === "replies" ? t("replies.prompt") : null}
                      {id === "catalog" ? t("catalog.product") : null}
                      {id === "location" ? t("location.place") : null}
                    </p>
                    {id === "replies" ? (
                      <div className="mp-panel__actions">
                        <span className="mp-panel__chip text-sm">{t("replies.one")}</span>
                        <span className="mp-panel__chip text-sm">{t("replies.two")}</span>
                        <span className="mp-panel__chip text-sm">{t("replies.three")}</span>
                      </div>
                    ) : (
                      <>
                        <div className="mp-rich__art">
                          <MessageKindArt id={id} />
                        </div>
                        {id === "catalog" ? (
                          <p className="mp-rich__meta">
                            <strong className="tabular-nums">{t("catalog.price")}</strong>
                            <span>{t("catalog.note")}</span>
                          </p>
                        ) : null}
                        {id === "location" ? (
                          <p className="mp-rich__meta">
                            <MapPinIcon size={15} aria-hidden="true" />
                            <span>{t("location.note")}</span>
                          </p>
                        ) : null}
                      </>
                    )}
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
