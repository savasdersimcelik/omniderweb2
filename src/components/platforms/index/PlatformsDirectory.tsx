import Image from "next/image";
import {
  ArrowRightIcon,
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
import { Link } from "@/i18n/navigation";
import type { PlatformPageSlug } from "@/config/platform-pages";

export type PlatformSectionItem = {
  slug: PlatformPageSlug;
  name: string;
  iconSrc: string | null;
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
    <>
      {items.map((item, idx) => {
        const isAlt = idx % 2 === 1;
        const num = String(idx + 1).padStart(2, "0");
        const icons = cardIconsBySlug[item.slug];

        return (
          <section
            key={item.slug}
            id={`platform-${item.slug}`}
            data-platform={item.slug}
            className={`platform-section${isAlt ? " is-alt" : ""}`}
            aria-labelledby={`platform-title-${item.slug}`}
          >
            <Container className="platform-block">
              {/* Top row: Left Icon + Title | Right Description */}
              <div className="platform-block__head">
                <div className="platform-block__brand">
                  <span className="platform-block__num">{num}</span>
                  <h2
                    id={`platform-title-${item.slug}`}
                    className="platform-block__title"
                  >
                    <Link
                      href={`/platforms/${item.slug}`}
                      className="platform-block__title-link"
                    >
                      {item.iconSrc ? (
                        <span className="platform-block__mark-wrap">
                          <Image
                            src={item.iconSrc}
                            alt=""
                            width={26}
                            height={26}
                            className="platform-block__mark"
                            unoptimized
                          />
                        </span>
                      ) : null}
                      <span>{item.name}</span>
                    </Link>
                  </h2>
                </div>

                <div className="platform-block__summary">
                  <p className="platform-block__promise">{item.promise}</p>
                  <p className="platform-block__desc">{item.desc}</p>
                  <Link
                    href={`/platforms/${item.slug}`}
                    className="platform-block__more"
                  >
                    {learnMoreLabel}
                    <ArrowRightIcon size={15} aria-hidden />
                  </Link>
                </div>
              </div>

              {/* Center: 2 Dual CTAs */}
              <div className="platform-block__ctas">
                <Link href="/contact" className="platform-block__cta-secondary">
                  <PhoneCallIcon size={15} aria-hidden />
                  {callYouLabel}
                </Link>
                <Link href="/register" className="platform-block__cta-primary">
                  {startFreeLabel}
                  <ArrowRightIcon size={15} aria-hidden />
                </Link>
              </div>

              {/* Bottom: 4 Premium Feature Cards */}
              <ul className="platform-block__grid">
                {item.cards.map((card, cardIdx) => {
                  const Icon = icons[cardIdx] ?? SparklesIcon;
                  return (
                    <li key={card.title} className="platform-block__card">
                      <span className="platform-block__card-icon" aria-hidden>
                        <Icon size={18} strokeWidth={1.9} />
                      </span>
                      <h3>{card.title}</h3>
                      <p>{card.body}</p>
                    </li>
                  );
                })}
              </ul>
            </Container>
          </section>
        );
      })}
    </>
  );
}
