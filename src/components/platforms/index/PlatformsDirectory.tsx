import Image from "next/image";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BadgeCheckIcon,
  BotIcon,
  Building2Icon,
  CalendarClockIcon,
  CheckCheckIcon,
  Code2Icon,
  FileTextIcon,
  FolderKanbanIcon,
  GlobeIcon,
  HeartHandshakeIcon,
  InboxIcon,
  LayoutGridIcon,
  LockIcon,
  MailCheckIcon,
  MapPinIcon,
  MegaphoneIcon,
  MessageCircleIcon,
  MessageSquareTextIcon,
  MousePointerClickIcon,
  PaletteIcon,
  PaperclipIcon,
  PhoneCallIcon,
  QrCodeIcon,
  RefreshCwIcon,
  SendIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StarIcon,
  TagIcon,
  TerminalIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { RegisterCtaLink } from "@/components/cta";
import { DemoRequestButton } from "@/components/demo";
import { Link } from "@/i18n/navigation";
import type { PlatformPageSlug } from "@/config/platform-pages";

export type PlatformSectionItem = {
  slug: PlatformPageSlug;
  name: string;
  iconSrc: string | null;
  coverImageSrc: string;
  promise: string;
  desc: string;
  cards: ReadonlyArray<{ title: string; body: string }>;
};

type Props = {
  items: ReadonlyArray<PlatformSectionItem>;
  learnMoreLabel: string;
  callYouLabel: string;
  startFreeLabel: string;
};

const cardIconsBySlug: Record<
  PlatformPageSlug,
  readonly [LucideIcon, LucideIcon, LucideIcon, LucideIcon]
> = {
  "whatsapp-business": [
    Building2Icon,
    FileTextIcon,
    MegaphoneIcon,
    BadgeCheckIcon,
  ],
  "whatsapp-personal": [QrCodeIcon, UsersIcon, PaperclipIcon, RefreshCwIcon],
  instagram: [
    MessageCircleIcon,
    MessageSquareTextIcon,
    HeartHandshakeIcon,
    MegaphoneIcon,
  ],
  messenger: [
    InboxIcon,
    BotIcon,
    MousePointerClickIcon,
    MessageSquareTextIcon,
  ],
  telegram: [BotIcon, UsersIcon, TerminalIcon, PaperclipIcon],
  line: [BadgeCheckIcon, LayoutGridIcon, MapPinIcon, SparklesIcon],
  webchat: [Code2Icon, PaletteIcon, GlobeIcon, CalendarClockIcon],
  email: [Building2Icon, FolderKanbanIcon, ShieldCheckIcon, CheckCheckIcon],
  gmail: [LockIcon, RefreshCwIcon, TagIcon, UsersIcon],
  outlook: [Building2Icon, RefreshCwIcon, CalendarClockIcon, FolderKanbanIcon],
  "google-business": [MapPinIcon, StarIcon, Building2Icon, SparklesIcon],
  sms: [MegaphoneIcon, SendIcon, GlobeIcon, MailCheckIcon],
};

export function PlatformsDirectory({
  items,
  learnMoreLabel,
  callYouLabel,
  startFreeLabel,
}: Props) {
  return (
    <section className="platforms-directory" aria-label="Platforms directory">
      <div className="platforms-directory__wash" aria-hidden />

      <Container className="platforms-directory__inner">
        <div className="platforms-grid">
          {items.map((item, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            const icons = cardIconsBySlug[item.slug];

            return (
              <Link
                key={item.slug}
                id={`platform-${item.slug}`}
                data-platform={item.slug}
                href={`/platforms/${item.slug}`}
                className="platform-card"
              >
                {/* Cover image + floating brand icon */}
                <div className="platform-card__media">
                  <Image
                    src={item.coverImageSrc}
                    alt={item.name}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="platform-card__image"
                  />
                  <div className="platform-card__scrim" aria-hidden />

                  <span className="platform-card__index" aria-hidden>
                    {num}
                  </span>

                  <span className="platform-card__corner-arrow" aria-hidden>
                    <ArrowUpRightIcon size={16} strokeWidth={2} />
                  </span>

                  {item.iconSrc ? (
                    <span className="platform-card__brand-badge">
                      <Image
                        src={item.iconSrc}
                        alt=""
                        width={28}
                        height={28}
                        className="platform-card__brand-icon"
                        unoptimized
                      />
                    </span>
                  ) : null}
                </div>

                {/* Body */}
                <div className="section-intro platform-card__body">
                  <div className="platform-card__heading">
                    <h2 className="platform-card__name">{item.name}</h2>
                    <p className="platform-card__promise">{item.promise}</p>
                  </div>

                  <p className="platform-card__desc">{item.desc}</p>

                  {/* 4 key capabilities */}
                  <ul className="platform-card__features">
                    {item.cards.map((card, cardIdx) => {
                      const Icon = icons[cardIdx] ?? SparklesIcon;
                      return (
                        <li
                          key={card.title}
                          className="platform-card__feature"
                          title={card.body}
                        >
                          <span
                            className="platform-card__feature-icon"
                            aria-hidden
                          >
                            <Icon size={13} strokeWidth={2.1} />
                          </span>
                          <span className="platform-card__feature-title">
                            {card.title}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Card Footer */}
                  <div className="platform-card__footer">
                    <span className="platform-card__cta">
                      <span>{learnMoreLabel}</span>
                      <ArrowRightIcon
                        size={15}
                        strokeWidth={2.1}
                        className="platform-card__cta-arrow"
                        aria-hidden
                      />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom conversion bar */}
        <div className="platforms-directory__closing">
          <DemoRequestButton
            placement="platforms-directory"
            source="platforms-directory-bottom"
            className="platform-block__cta-secondary"
          >
            <PhoneCallIcon size={15} aria-hidden />
            {callYouLabel}
          </DemoRequestButton>
          <RegisterCtaLink
            placement="platforms-directory"
            className="platform-block__cta-primary"
          >
            {startFreeLabel}
            <ArrowRightIcon size={15} aria-hidden />
          </RegisterCtaLink>
        </div>
      </Container>
    </section>
  );
}
