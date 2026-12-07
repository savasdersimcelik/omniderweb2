import {
  CalendarDaysIcon,
  CheckCheckIcon,
  Link2Icon,
  ListIcon,
  MessageCircleIcon,
  ReplyIcon,
  StoreIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";

const formats = [
  { id: "buttons", icon: MessageCircleIcon },
  { id: "list", icon: ListIcon },
  { id: "link", icon: Link2Icon },
  { id: "form", icon: CalendarDaysIcon },
] as const;

export async function InteractiveSection() {
  const t = await getTranslations("PlatformWhatsAppBusiness.interactive");

  return (
    <section id="interactive" className="border-t border-line" aria-labelledby="wa-interactive-title">
      <Container className="section wa-section-stack">
        <header className="section-intro mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="wa-section-label">
            <MessageCircleIcon aria-hidden="true" />
            {t("eyebrow")}
          </p>
          <h2 id="wa-interactive-title" className="heading-section mt-3 text-balance">
            {t("title")}
          </h2>
          <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>
        </header>

        <div className="wa-biz-interactive__panel">
          <dl className="wa-biz-interactive__formats">
            {formats.map(({ id, icon: Icon }) => (
              <div key={id} className="wa-biz-interactive__format">
                <dt>
                  <span className="wa-biz-interactive__icon"><Icon size={19} aria-hidden="true" /></span>
                  {t(`labels.${id}`)}
                </dt>
                <dd>{t(`cards.${id}`)}</dd>
              </div>
            ))}
          </dl>
          <div className="wa-biz-interactive__stage">
            <figure className="wa-biz-interactive__chat">
              <figcaption className="wa-biz-interactive__chat-header">
                <StoreIcon size={24} aria-hidden="true" />
                <div>
                  <strong>{t("business")}</strong>
                  <span>{t("preview")} · WhatsApp</span>
                </div>
              </figcaption>
              <div className="wa-biz-interactive__thread">
                <div className="wa-biz-interactive__incoming">
                  <p>{t("buttons.body")}</p>
                  <ul className="wa-biz-interactive__replies">
                    {([0, 1, 2] as const).map((i) => (
                      <li key={i}><ReplyIcon size={14} aria-hidden="true" />{t(`buttons.options.${i}`)}</li>
                    ))}
                  </ul>
                </div>
                <p className="wa-biz-interactive__outgoing">
                  {t("buttons.options.0")} <CheckCheckIcon size={16} aria-hidden="true" />
                </p>
                <div className="wa-biz-interactive__incoming"><p>{t("buttons.follow")}</p></div>
              </div>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  );
}
