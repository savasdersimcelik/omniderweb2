import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { DemoRequestButton } from "@/components/demo";
import { Container } from "@/components/layout/Container";
import { HeroTrust } from "@/components/trust";
import { Link } from "@/i18n/navigation";

const orbitIcons = [
  { src: "/icons/platforms/whatsapp-business.png", label: "WhatsApp", slot: "tl" },
  { src: "/icons/platforms/instagram.png", label: "Instagram", slot: "tr" },
  { src: "/icons/platforms/messenger.png", label: "Messenger", slot: "ml" },
  { src: "/icons/platforms/telegram.png", label: "Telegram", slot: "mr" },
  { src: "/icons/platforms/gmail.png", label: "Gmail", slot: "bl" },
  { src: "/icons/platforms/webchat.svg", label: "Web chat", slot: "br" },
  { src: "/icons/platforms/google-business.png", label: "Google", slot: "top", from: "lg" },
  { src: "/icons/platforms/sms.png", label: "SMS", slot: "outer-r", from: "lg" },
] as const;

export async function LeadHero() {
  const t = await getTranslations("HomePage.lead");
  const nav = await getTranslations("Nav");

  return (
    <section className="home-lead" aria-labelledby="home-lead-title">
      <Container className="home-lead__layout">
        <div className="home-lead__copy">
          <HeroTrust className="home-lead__trust" />
          <h1 id="home-lead-title" className="home-lead__title">
            <span>{t("titleLine1")}</span>
            <span className="home-lead__title-accent">{t("titleLine2")}</span>
          </h1>
          <p className="home-lead__body">{t("body")}</p>
          <div className="home-lead__actions">
            <DemoRequestButton source="home-lead" className="btn-primary">
              {t("cta")}
              <ArrowUpRight className="size-4" aria-hidden />
            </DemoRequestButton>
            <Link href="/register" className="home-lead__ghost">
              {nav("startFree")}
            </Link>
          </div>

          <ul className="home-lead__mobile-icons" aria-hidden>
            {orbitIcons.slice(0, 6).map((icon) => (
              <li key={icon.slot} className="home-lead__mobile-icon">
                <Image src={icon.src} alt="" width={22} height={22} unoptimized />
              </li>
            ))}
          </ul>
        </div>

        <div className="home-lead__visual">
          <div className="home-lead__orbit" aria-hidden>
            {orbitIcons.map((icon, index) => (
              <span
                key={icon.slot}
                className={`home-lead__float home-lead__float--${icon.slot}${
                  "from" in icon ? ` home-lead__float--${icon.from}` : ""
                }`}
                style={{ animationDelay: `${-index * 0.8}s` }}
              >
                <Image src={icon.src} alt="" width={28} height={28} unoptimized />
              </span>
            ))}
          </div>

          <Image
            src="/images/home/lead-hero.png"
            alt=""
            width={784}
            height={1168}
            priority
            className="home-lead__person"
          />
        </div>
      </Container>
    </section>
  );
}
