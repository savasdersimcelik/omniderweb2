"use client";

import { useState, type KeyboardEvent } from "react";
import { ArrowUpRightIcon, CheckCheckIcon, MessageCircleIcon, ReplyIcon, StoreIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

const FORMATS = ["buttons", "list", "link", "form"] as const;

type FormatId = (typeof FORMATS)[number];

export function InteractiveSection() {
  const t = useTranslations("PlatformWhatsAppBusiness.interactive");
  const [active, setActive] = useState<FormatId>("buttons");
  const [swapped, setSwapped] = useState(false);

  function select(id: FormatId) {
    if (id === active) return;
    setSwapped(true);
    setActive(id);
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const nextKey = event.key === "ArrowDown" || event.key === "ArrowRight";
    const prevKey = event.key === "ArrowUp" || event.key === "ArrowLeft";
    if (!nextKey && !prevKey && event.key !== "Home" && event.key !== "End") return;

    event.preventDefault();
    const last = FORMATS.length - 1;
    const next =
      event.key === "Home" ? 0 : event.key === "End" ? last : nextKey ? (index + 1) % FORMATS.length : (index + last) % FORMATS.length;
    const id = FORMATS[next];
    select(id);
    document.getElementById(`wa-interactive-tab-${id}`)?.focus();
  }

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
          <div className="wa-biz-interactive__formats" role="tablist" aria-orientation="vertical" aria-labelledby="wa-interactive-title">
            {FORMATS.map((id, index) => {
              const selected = id === active;
              return (
                <button
                  key={id}
                  id={`wa-interactive-tab-${id}`}
                  type="button"
                  role="tab"
                  className={cn("wa-biz-interactive__format", selected && "is-active")}
                  aria-selected={selected}
                  aria-controls="wa-interactive-stage"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  <span className="wa-biz-interactive__row">
                    <span className="wa-biz-interactive__index">{String(index + 1).padStart(2, "0")}</span>
                    <span className="wa-biz-interactive__body">
                      <span className="wa-biz-interactive__title transition-colors">{t(`labels.${id}`)}</span>
                      <span className="wa-biz-interactive__detail" aria-hidden={!selected}>
                        <span>
                          <span className="wa-biz-interactive__copy">{t(`cards.${id}`)}</span>
                        </span>
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="wa-interactive-stage"
            className="wa-biz-interactive__stage"
            role="tabpanel"
            aria-labelledby={`wa-interactive-tab-${active}`}
          >
            <p className="sr-only" aria-live="polite">
              {t(`labels.${active}`)}. {t(`cards.${active}`)}
            </p>
            <figure className="wa-biz-interactive__chat">
              <figcaption className="wa-biz-interactive__chat-header">
                <StoreIcon size={24} aria-hidden="true" />
                <div>
                  <strong>{t("business")}</strong>
                  <span>{t("preview")} · WhatsApp</span>
                </div>
              </figcaption>
              <div key={active} className={cn("wa-biz-interactive__thread", swapped && "is-swap")}>
                <Preview id={active} />
              </div>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Preview({ id }: { id: FormatId }) {
  const t = useTranslations("PlatformWhatsAppBusiness.interactive");

  if (id === "buttons") {
    const options = t.raw("buttons.options") as string[];
    return (
      <>
        <div className="wa-biz-interactive__incoming">
          <p>{t("buttons.body")}</p>
          <ul className="wa-biz-interactive__replies">
            {options.map((option) => (
              <li key={option}>
                <ReplyIcon size={14} aria-hidden="true" />
                {option}
              </li>
            ))}
          </ul>
        </div>
        <p className="wa-biz-interactive__outgoing">
          {options[0]} <CheckCheckIcon size={16} aria-hidden="true" />
        </p>
        <div className="wa-biz-interactive__incoming">
          <p>{t("buttons.follow")}</p>
        </div>
      </>
    );
  }

  if (id === "list") {
    const items = t.raw("list.items") as { name: string; price: string }[];
    return (
      <>
        <div className="wa-biz-interactive__incoming">
          <p>{t("list.body")}</p>
          <ul className="wa-biz-interactive__menu">
            {items.map((item, index) => (
              <li key={item.name} className={index === 0 ? "is-picked" : undefined}>
                <span>{item.name}</span>
                <small>{item.price}</small>
              </li>
            ))}
          </ul>
        </div>
        <p className="wa-biz-interactive__outgoing">
          {t("list.picked")} <CheckCheckIcon size={16} aria-hidden="true" />
        </p>
        <div className="wa-biz-interactive__incoming">
          <p>{t("list.follow")}</p>
        </div>
      </>
    );
  }

  if (id === "link") {
    return (
      <>
        <div className="wa-biz-interactive__incoming">
          <p>{t("link.body")}</p>
          <p className="wa-biz-interactive__cta">
            {t("link.cta")} <ArrowUpRightIcon size={14} aria-hidden="true" />
          </p>
        </div>
        <p className="wa-biz-interactive__outgoing">
          {t("link.cta")} <CheckCheckIcon size={16} aria-hidden="true" />
        </p>
        <div className="wa-biz-interactive__incoming">
          <p>{t("link.follow")}</p>
        </div>
      </>
    );
  }

  const slots = t.raw("form.slots") as string[];
  return (
    <>
      <div className="wa-biz-interactive__incoming">
        <p>{t("form.body")}</p>
        <ul className="wa-biz-interactive__menu">
          {slots.map((slot, index) => (
            <li key={slot} className={index === 0 ? "is-picked" : undefined}>
              <span>{slot}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="wa-biz-interactive__outgoing">
        {t("form.picked")} <CheckCheckIcon size={16} aria-hidden="true" />
      </p>
      <div className="wa-biz-interactive__incoming">
        <p>{t("form.follow")}</p>
      </div>
    </>
  );
}
