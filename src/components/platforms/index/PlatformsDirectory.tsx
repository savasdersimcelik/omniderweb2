import Image from "next/image";
import { ArrowRightIcon, CheckIcon } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Link } from "@/i18n/navigation";
import type { PlatformPageSlug } from "@/config/platform-pages";
import { PlatformShowcaseWidget } from "./PlatformShowcaseWidget";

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
};

export function PlatformsDirectory({ items, learnMoreLabel }: Props) {
  return (
    <>
      {items.map((item, idx) => {
        const isAlt = idx % 2 === 1;
        const num = String(idx + 1).padStart(2, "0");

        return (
          <section
            key={item.slug}
            id={`platform-${item.slug}`}
            data-platform={item.slug}
            className={`platform-section${isAlt ? " is-alt" : ""}`}
            aria-labelledby={`platform-title-${item.slug}`}
          >
            <Container className="platform-block">
              <div
                className={`platform-block__split${
                  isAlt ? " is-reversed" : ""
                }`}
              >
                {/* Editorial & Capabilities */}
                <div className="platform-block__content">
                  <div className="platform-block__meta">
                    <span className="platform-block__num">{num}</span>
                  </div>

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

                  <p className="platform-block__promise">{item.promise}</p>
                  <p className="platform-block__desc">{item.desc}</p>

                  <ul className="platform-block__grid">
                    {item.cards.map((card) => (
                      <li key={card.title} className="platform-block__card">
                        <div className="platform-block__card-head">
                          <span className="platform-block__check" aria-hidden>
                            <CheckIcon size={12} />
                          </span>
                          <h3>{card.title}</h3>
                        </div>
                        <p>{card.body}</p>
                      </li>
                    ))}
                  </ul>

                  <div className="platform-block__actions">
                    <Link
                      href={`/platforms/${item.slug}`}
                      className="platform-block__cta"
                    >
                      {learnMoreLabel}
                      <ArrowRightIcon aria-hidden />
                    </Link>
                  </div>
                </div>

                {/* Bespoke SaaS Widget */}
                <div className="platform-block__visual">
                  <PlatformShowcaseWidget
                    slug={item.slug}
                    iconSrc={item.iconSrc}
                    platformName={item.name}
                  />
                </div>
              </div>
            </Container>
          </section>
        );
      })}
    </>
  );
}
