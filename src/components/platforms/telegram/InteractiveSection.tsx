import { BarChart3Icon, ImagesIcon, MessageCircleIcon } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { TelegramFormatArt } from "./TelegramFormatArt";

const pollShares = [0.5, 0.3, 0.2] as const;
const menuOptions = [0, 1, 2] as const;

export async function InteractiveSection() {
  const t = await getTranslations("PlatformTelegram.interactive");
  const percent = new Intl.NumberFormat(await getLocale(), { style: "percent" });

  return (
    <section
      id="interactive"
      className="tg-formats border-t border-line"
      aria-labelledby="tg-interactive-title"
    >
      <Container className="section">
        <header className="section-intro mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="wa-section-label">
            <MessageCircleIcon aria-hidden="true" />
            {t("eyebrow")}
          </p>
          <h2 id="tg-interactive-title" className="heading-section mt-3 text-balance">
            {t("title")}
          </h2>
          <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>
        </header>

        <div className="tg-formats__grid">
          <article className="tg-formats__card" data-format="albums">
            <div className="tg-formats__mesh" aria-hidden="true" />
            <header className="tg-formats__header">
              <div className="tg-formats__heading">
                <ImagesIcon aria-hidden="true" />
                <h3>{t("tabs.albums")}</h3>
              </div>
              <p>{t("cards.albums")}</p>
            </header>
            <div className="tg-formats__preview">
              <div className="tg-formats__frame">
                <div className="tg-formats__sheet">
                  <p className="tg-formats__caption">
                    <ImagesIcon aria-hidden="true" />
                    {t("tabs.albums")}
                  </p>
                  <p className="tg-formats__quote">{t("albums.title")}</p>
                  <div className="tg-formats__art">
                    <TelegramFormatArt id="albums" />
                  </div>
                  <p className="tg-formats__meta">{t("albums.subtitle")}</p>
                </div>
              </div>
            </div>
          </article>

          <article className="tg-formats__card" data-format="menus">
            <div className="tg-formats__mesh" aria-hidden="true" />
            <header className="tg-formats__header">
              <div className="tg-formats__heading">
                <MessageCircleIcon aria-hidden="true" />
                <h3>{t("tabs.menus")}</h3>
              </div>
              <p>{t("cards.menus")}</p>
            </header>
            <div className="tg-formats__preview">
              <div className="tg-formats__frame">
                <div className="tg-formats__sheet">
                  <p className="tg-formats__caption">
                    <MessageCircleIcon aria-hidden="true" />
                    {t("tabs.menus")}
                  </p>
                  <p className="tg-formats__quote">{t("menus.prompt")}</p>
                  <div className="tg-formats__art">
                    <TelegramFormatArt id="menus" />
                  </div>
                  <div className="tg-formats__chips">
                    {menuOptions.map((index) => (
                      <span key={index} className="tg-formats__chip">
                        {t(`menus.options.${index}`)}
                      </span>
                    ))}
                  </div>
                  <p className="tg-formats__meta">{t("menus.follow")}</p>
                </div>
              </div>
            </div>
          </article>

          <article className="tg-formats__card" data-format="polls">
            <div className="tg-formats__mesh" aria-hidden="true" />
            <header className="tg-formats__header">
              <div className="tg-formats__heading">
                <BarChart3Icon aria-hidden="true" />
                <h3>{t("tabs.polls")}</h3>
              </div>
              <p>{t("cards.polls")}</p>
            </header>
            <div className="tg-formats__preview">
              <div className="tg-formats__frame">
                <div className="tg-formats__sheet">
                  <p className="tg-formats__caption">
                    <BarChart3Icon aria-hidden="true" />
                    {t("tabs.polls")}
                  </p>
                  <p className="tg-formats__quote">{t("polls.intro")}</p>
                  <div className="tg-formats__art">
                    <TelegramFormatArt id="polls" />
                  </div>
                  <ul className="tg-formats__results">
                    {pollShares.map((share, index) => (
                      <li key={t(`polls.days.${index}`)}>
                        <span>{t(`polls.days.${index}`)}</span>
                        <b>{percent.format(share)}</b>
                        <div aria-hidden="true">
                          <i style={{ width: `${share * 100}%` }} />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
