import { CameraIcon, CheckIcon, HeadphonesIcon, ImagesIcon, MessageCircleIcon, WatchIcon } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";

const albumTiles = [HeadphonesIcon, WatchIcon, CameraIcon] as const;
const pollShares = [0.5, 0.3, 0.2] as const;

export async function InteractiveSection() {
  const t = await getTranslations("PlatformTelegram.interactive");
  const percent = new Intl.NumberFormat(await getLocale(), { style: "percent" });

  return (
    <section id="interactive" className="tg-formats border-t border-line" aria-labelledby="tg-interactive-title">
      <Container className="section">
        <header className="section-intro mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="wa-section-label"><MessageCircleIcon aria-hidden="true" />{t("eyebrow")}</p>
          <h2 id="tg-interactive-title" className="heading-section mt-3 text-balance">{t("title")}</h2>
          <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>
        </header>

        <div className="tg-formats__grid">
          <article className="tg-formats__album">
            <h3>{t("tabs.albums")}</h3>
            <p>{t("cards.albums")}</p>
            <figure>
              <div className="tg-formats__mosaic" aria-hidden="true">
                {albumTiles.map((Icon, index) => (
                  <span key={index}><Icon strokeWidth={1.3} /></span>
                ))}
              </div>
              <figcaption>
                <ImagesIcon size={20} aria-hidden="true" />
                <div><strong>{t("albums.title")}</strong><small>{t("albums.subtitle")}</small></div>
              </figcaption>
            </figure>
          </article>

          <article className="tg-formats__example">
            <h3>{t("tabs.menus")}</h3>
            <p>{t("cards.menus")}</p>
            <div className="tg-formats__sample">
              <strong>{t("menus.prompt")}</strong>
              <ul className="tg-formats__keys">
                {([0, 1, 2] as const).map((i) => (
                  <li key={i}>{i === 0 && <CheckIcon size={14} aria-hidden="true" />}{t(`menus.options.${i}`)}</li>
                ))}
              </ul>
              <p>{t("menus.follow")}</p>
            </div>
          </article>

          <article className="tg-formats__example">
            <h3>{t("tabs.polls")}</h3>
            <p>{t("cards.polls")}</p>
            <div className="tg-formats__sample">
              <strong>{t("polls.intro")}</strong>
              <ul className="tg-formats__results">
                {pollShares.map((share, i) => (
                  <li key={i}>
                    <span>{t(`polls.days.${i}`)}</span><b>{percent.format(share)}</b>
                    <div aria-hidden="true"><i style={{ width: `${share * 100}%` }} /></div>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
