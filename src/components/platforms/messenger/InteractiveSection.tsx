import { CalendarCheckIcon, ExternalLinkIcon, GalleryHorizontalEndIcon, MailIcon, MessageCircleIcon, PhoneIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { MessengerFormatArt } from "./MessengerFormatArt";

const actionIcons = { url: ExternalLinkIcon, call: PhoneIcon, email: MailIcon };

type Product = { name: string; price: string };
type Action = { id: keyof typeof actionIcons; label: string };

export async function InteractiveSection() {
  const t = await getTranslations("PlatformMessenger.interactive");
  const products = t.raw("products.items") as Product[];
  const options = t.raw("quick.options") as string[];
  const actions = t.raw("actions.buttons") as Action[];
  const featured = products[0]?.name ?? t("tabs.cards");

  return (
    <section id="interactive" className="ms-formats border-t border-line" aria-labelledby="ms-interactive-title">
      <Container className="section">
        <header className="section-intro mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="wa-section-label"><MessageCircleIcon aria-hidden="true" />{t("eyebrow")}</p>
          <h2 id="ms-interactive-title" className="heading-section mt-3 text-balance">{t("title")}</h2>
          <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>
        </header>

        <div className="ms-formats__grid">
          <article className="ms-formats__card" data-format="cards">
            <div className="ms-formats__field">
              <p className="ms-formats__caption">
                <GalleryHorizontalEndIcon aria-hidden="true" />
                {t("tabs.cards")}
              </p>
              <p className="ms-formats__quote">{featured}</p>
              <div className="ms-formats__art">
                <MessengerFormatArt id="cards" />
              </div>
            </div>
            <div className="ms-formats__sheet">
              <p>{t("cards.cards")}</p>
              <ul className="ms-formats__prices">
                {products.map((product) => (
                  <li key={product.name}>
                    <span>{product.name}</span>
                    <strong>{product.price}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="ms-formats__card" data-format="quick">
            <div className="ms-formats__field">
              <p className="ms-formats__caption">
                <MessageCircleIcon aria-hidden="true" />
                {t("tabs.quick")}
              </p>
              <p className="ms-formats__quote">{t("quick.prompt")}</p>
              <div className="ms-formats__art">
                <MessengerFormatArt id="quick" />
              </div>
            </div>
            <div className="ms-formats__sheet">
              <p>{t("cards.quick")}</p>
              <div className="ms-formats__chips">
                {options.map((option) => (
                  <span key={option} className="ms-formats__chip">{option}</span>
                ))}
              </div>
              <p className="ms-formats__meta">
                <CalendarCheckIcon aria-hidden="true" />
                <span>{t("quick.follow")}</span>
              </p>
            </div>
          </article>

          <article className="ms-formats__card" data-format="actions">
            <div className="ms-formats__field">
              <p className="ms-formats__caption">
                <PhoneIcon aria-hidden="true" />
                {t("tabs.actions")}
              </p>
              <p className="ms-formats__quote">{t("actions.prompt")}</p>
              <div className="ms-formats__art">
                <MessengerFormatArt id="actions" />
              </div>
            </div>
            <div className="ms-formats__sheet">
              <p>{t("cards.actions")}</p>
              <ul className="ms-formats__actions">
                {actions.map(({ id, label }) => {
                  const Icon = actionIcons[id];
                  return (
                    <li key={id}>
                      <Icon aria-hidden="true" />
                      {label}
                    </li>
                  );
                })}
              </ul>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
