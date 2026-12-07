import { CalendarCheckIcon, CheckIcon, ExternalLinkIcon, MailIcon, MessageCircleIcon, PhoneIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { ProductArt } from "./ProductArt";

const actionIcons = { url: ExternalLinkIcon, call: PhoneIcon, email: MailIcon };

type Product = { name: string; price: string; tone: "bag" | "shoe" | "watch" };
type Action = { id: keyof typeof actionIcons; label: string };

export async function InteractiveSection() {
  const t = await getTranslations("PlatformMessenger.interactive");
  const products = t.raw("products.items") as Product[];
  const options = t.raw("quick.options") as string[];
  const actions = t.raw("actions.buttons") as Action[];

  return (
    <section id="interactive" className="ms-formats border-t border-line" aria-labelledby="ms-interactive-title">
      <Container className="section">
        <header className="section-intro mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="wa-section-label"><MessageCircleIcon aria-hidden="true" />{t("eyebrow")}</p>
          <h2 id="ms-interactive-title" className="heading-section mt-3 text-balance">{t("title")}</h2>
          <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>
        </header>

        <div className="ms-formats__grid">
          <article className="ms-formats__catalog">
            <header>
              <h3>{t("tabs.cards")}</h3>
              <p>{t("cards.cards")}</p>
            </header>
            <ul className="ms-formats__products">
              {products.map(({ name, price, tone }) => (
                <li key={tone}>
                  <div className="ms-formats__art" data-tone={tone}><ProductArt tone={tone} /></div>
                  <div className="ms-formats__caption"><strong>{name}</strong><span>{price}</span></div>
                </li>
              ))}
            </ul>
          </article>

          <article className="ms-formats__example">
            <h3>{t("tabs.quick")}</h3>
            <p>{t("cards.quick")}</p>
            <div className="ms-formats__sample">
              <p>{t("quick.prompt")}</p>
              <ul className="ms-formats__replies">
                {options.map((option, index) => (
                  <li key={option} data-selected={index === 1 || undefined}>
                    {index === 1 && <CheckIcon size={14} aria-hidden="true" />}{option}
                  </li>
                ))}
              </ul>
              <p className="ms-formats__confirmation">
                <CalendarCheckIcon size={15} aria-hidden="true" />{t("quick.follow")}
              </p>
            </div>
          </article>

          <article className="ms-formats__example">
            <h3>{t("tabs.actions")}</h3>
            <p>{t("cards.actions")}</p>
            <div className="ms-formats__sample">
              <p>{t("actions.prompt")}</p>
              <ul className="ms-formats__actions">
                {actions.map(({ id, label }) => {
                  const Icon = actionIcons[id];
                  return <li key={id}><Icon size={17} aria-hidden="true" />{label}</li>;
                })}
              </ul>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
