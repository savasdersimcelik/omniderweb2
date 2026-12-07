"use client";

import { useMemo, useState } from "react";
import { InboxIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useCommentsDesktop } from "./useCommentsDesktop";

import "./comments-section.css";
import "./comments-inbox.css";

const VIEWS = ["all", "awaiting", "replied", "auto_replied", "hidden"] as const;
const PLATFORMS = ["instagram", "facebook", "google-business"] as const;

type View = (typeof VIEWS)[number];
type Platform = (typeof PLATFORMS)[number];
type Status = Exclude<View, "all">;

const ITEMS = [
  { id: "igSize", platform: "instagram", status: "awaiting", reply: null },
  { id: "googleStars", platform: "google-business", status: "replied", reply: "agent", stars: 5 },
  { id: "fbQuestion", platform: "facebook", status: "auto_replied", reply: "bot" },
  { id: "igStock", platform: "instagram", status: "auto_replied", reply: "bot" },
  { id: "fbSpam", platform: "facebook", status: "hidden", reply: null },
] as const;

type Item = (typeof ITEMS)[number];

const BADGE: Record<Status, string> = {
  awaiting: "is-awaiting",
  replied: "is-replied",
  auto_replied: "is-auto",
  hidden: "is-hidden",
};

export function CommentsUnifiedInboxSection() {
  const t = useTranslations("CommentsProductPage.inbox");
  const desktop = useCommentsDesktop();
  const [view, setView] = useState<View>("all");
  const [platform, setPlatform] = useState<Platform | null>(null);
  const [activeId, setActiveId] = useState<Item["id"] | null>(null);
  const [draft, setDraft] = useState("");
  const [sent, setSent] = useState<Partial<Record<Item["id"], string>>>({});

  const rows = useMemo(
    () =>
      ITEMS.filter((item) => {
        if (view !== "all" && item.status !== view) return false;
        if (platform && item.platform !== platform) return false;
        return true;
      }),
    [platform, view],
  );

  const active = ITEMS.find((item) => item.id === activeId) ?? null;

  const openRow = (item: Item) => {
    setActiveId(item.id);
    setDraft(
      item.platform === "google-business" && item.reply
        ? t(`items.${item.id}.reply`)
        : "",
    );
  };

  const replyText = (item: Item) => {
    if (sent[item.id]) return sent[item.id];
    if (!item.reply) return "";
    return t(`items.${item.id}.reply`);
  };

  return (
    <section
      id="comments-inbox"
      className="cm-section border-t border-line"
      aria-labelledby="comments-inbox-title"
    >
      <Container className="section">
        <header className="section-intro cm-section__header">
          <div>
            <p className="wa-section-label">
              <InboxIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="comments-inbox-title" className="heading-section mt-3">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="cm-board">
          <div className="cm-inbox__toolbar">
            <div className="cm-inbox__tabs" role="tablist" aria-label={t("tabsLabel")}>
              {VIEWS.map((id) => {
                const selected = view === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    id={`comments-view-${id}`}
                    aria-selected={selected}
                    aria-controls="comments-inbox-list"
                    className={cn("cm-inbox__tab", selected && "is-on")}
                    onClick={() => setView(id)}
                  >
                    {t(`statuses.${id}`)}
                    <span>{t(`summary.${id}`)}</span>
                  </button>
                );
              })}
            </div>
            <div className="cm-inbox__pills" role="group" aria-label={t("platformsLabel")}>
              {PLATFORMS.map((id) => {
                const selected = platform === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={selected}
                    className={cn("cm-inbox__pill", selected && "is-on")}
                    onClick={() => setPlatform(selected ? null : id)}
                  >
                    {t(`platforms.${id}`)}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="comments-inbox-list"
            role="tabpanel"
            aria-labelledby={`comments-view-${view}`}
          >
            {rows.length === 0 ? (
              <div className="cm-inbox__empty">
                <p className="text-sm font-semibold">{t("emptyTitle")}</p>
                <p className="text-sm text-pretty text-ink-subtle">{t("emptyBody")}</p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setView("all");
                    setPlatform(null);
                  }}
                >
                  {t("clearFilters")}
                </Button>
              </div>
            ) : (
              <ul className="cm-inbox__list" aria-label={t("listLabel")}>
                {rows.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={cn("cm-inbox__row", activeId === item.id && "is-on")}
                      aria-haspopup="dialog"
                      aria-expanded={activeId === item.id}
                      onClick={() => openRow(item)}
                    >
                      <PlatformIcon
                        name={item.platform}
                        alt=""
                        size={22}
                        frameClassName="h-9 w-9"
                      />
                      <span className="cm-inbox__main">
                        <span className="cm-inbox__meta">
                          <span className="cm-inbox__name">{t(`items.${item.id}.sender`)}</span>
                          {"stars" in item ? (
                            <span className="text-xs text-ink-subtle" aria-label={t("drawer.stars", { count: item.stars })}>
                              {"★".repeat(item.stars)}
                              {"☆".repeat(5 - item.stars)}
                            </span>
                          ) : null}
                          <span className={cn("cm-badge", BADGE[item.status])}>
                            {t(`statuses.${item.status}`)}
                          </span>
                          <span className="cm-inbox__time">{t(`items.${item.id}.time`)}</span>
                        </span>
                        <span className="cm-inbox__text">{t(`items.${item.id}.text`)}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <p className="sr-only" aria-live="polite">
            {t("filterStatus", { count: rows.length })}
          </p>
        </div>

        <Sheet
          open={active != null}
          onOpenChange={(open) => {
            if (!open) setActiveId(null);
          }}
        >
          <SheetContent
            side={desktop ? "right" : "bottom"}
            closeLabel={t("drawer.close")}
            className="max-h-[min(85vh,40rem)] overflow-y-auto sm:max-w-md"
          >
            {active ? (
              <>
                <SheetHeader>
                  <SheetTitle>{t(`items.${active.id}.sender`)}</SheetTitle>
                  <SheetDescription>{t("drawer.hint")}</SheetDescription>
                </SheetHeader>
                <div className="cm-inbox__thread px-4 pb-4">
                  <div className="cm-inbox__post">
                    <div className="cm-thumb" aria-hidden="true">
                      {t(`platforms.${active.platform}`).slice(0, 2)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-ink-subtle">{t("drawer.postLabel")}</p>
                      <p className="text-sm font-semibold">{t(`items.${active.id}.post`)}</p>
                    </div>
                  </div>
                  <article className="cm-inbox__bubble">
                    <p className="text-sm leading-6">{t(`items.${active.id}.text`)}</p>
                  </article>
                  {replyText(active) ? (
                    <article className="cm-inbox__bubble is-reply">
                      <p className="text-xs font-semibold text-primary">
                        {sent[active.id] || active.reply === "agent"
                          ? t("drawer.agent")
                          : t("drawer.bot")}
                      </p>
                      <p className="text-sm leading-6">{replyText(active)}</p>
                    </article>
                  ) : null}
                  {active.status === "hidden" ? (
                    <p className="text-sm text-ink-subtle">{t("drawer.hiddenNote")}</p>
                  ) : (
                    <form
                      className="cm-inbox__composer"
                      onSubmit={(event) => {
                        event.preventDefault();
                        const message = draft.trim();
                        if (!message) return;
                        setSent((current) => ({ ...current, [active.id]: message }));
                        setDraft("");
                      }}
                    >
                      <label className="sr-only" htmlFor="comments-quick-reply">
                        {t("drawer.placeholder")}
                      </label>
                      <textarea
                        id="comments-quick-reply"
                        rows={3}
                        value={draft}
                        placeholder={t("drawer.placeholder")}
                        onChange={(event) => setDraft(event.target.value)}
                      />
                      <Button type="submit" size="sm">
                        {t("drawer.send")}
                      </Button>
                    </form>
                  )}
                </div>
              </>
            ) : null}
          </SheetContent>
        </Sheet>
      </Container>
    </section>
  );
}
