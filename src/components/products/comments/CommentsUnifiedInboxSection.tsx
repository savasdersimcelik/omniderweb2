"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  InboxIcon,
  MessageSquareTextIcon,
  SparklesIcon,
  StarIcon,
  UserRoundIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { IconTile } from "@/components/reui/icon-tile";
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

import "./comments-section.css";
import "./comments-inbox.css";

const VIEWS = ["all", "awaiting", "replied", "auto_replied", "hidden"] as const;
const PLATFORMS = ["instagram", "facebook", "google-business"] as const;

type View = (typeof VIEWS)[number];
type Platform = (typeof PLATFORMS)[number];
type Status = Exclude<View, "all">;

const ITEMS = [
  {
    id: "igSize",
    platform: "instagram" as const,
    status: "awaiting" as const,
    reply: null,
    image: "/images/products/comments/context-reels.jpg",
  },
  {
    id: "googleStars",
    platform: "google-business" as const,
    status: "replied" as const,
    reply: "agent" as const,
    stars: 5,
    image: "/images/products/comments/context-place.jpg",
  },
  {
    id: "fbQuestion",
    platform: "facebook" as const,
    status: "auto_replied" as const,
    reply: "bot" as const,
    image: "/images/products/comments/context-ad.jpg",
  },
  {
    id: "igStock",
    platform: "instagram" as const,
    status: "auto_replied" as const,
    reply: "bot" as const,
    image: "/images/products/comments/context-reels.jpg",
  },
  {
    id: "fbSpam",
    platform: "facebook" as const,
    status: "hidden" as const,
    reply: null,
    image: "/images/products/comments/context-ad.jpg",
  },
] as const;

type Item = (typeof ITEMS)[number];

const STATUS_BADGE: Record<
  Status,
  "warning-light" | "success-light" | "primary-light" | "outline"
> = {
  awaiting: "warning-light",
  replied: "success-light",
  auto_replied: "primary-light",
  hidden: "outline",
};

function useWideBoard() {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia("(min-width: 900px)");
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(min-width: 900px)").matches,
    () => true,
  );
}

export function CommentsUnifiedInboxSection() {
  const t = useTranslations("CommentsProductPage.inbox");
  const wide = useWideBoard();
  const [view, setView] = useState<View>("all");
  const [platform, setPlatform] = useState<Platform | null>(null);
  // null until the user picks a row — otherwise mobile opens the bottom sheet on load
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
  const activeVisible = Boolean(active && rows.some((row) => row.id === active.id));
  const desktopItem = activeVisible ? active! : rows[0] ?? null;

  const openRow = (item: Item) => {
    setActiveId(item.id);
    setDraft(
      item.platform === "google-business" && item.reply
        ? t(`items.${item.id}.reply`)
        : sent[item.id] ?? "",
    );
  };

  const replyText = (item: Item) => {
    if (sent[item.id]) return sent[item.id];
    if (!item.reply) return "";
    return t(`items.${item.id}.reply`);
  };

  const clearFilters = () => {
    setView("all");
    setPlatform(null);
  };

  const threadItem = wide ? desktopItem : activeVisible ? active! : null;
  const thread = threadItem ? (
    <ThreadPanel
      item={threadItem}
      draft={draft}
      setDraft={setDraft}
      reply={replyText(threadItem) ?? ""}
      replyIsAgent={Boolean(sent[threadItem.id]) || threadItem.reply === "agent"}
      onSend={(message) => {
        setSent((current) => ({ ...current, [threadItem.id]: message }));
        setDraft("");
      }}
    />
  ) : (
    <InboxIdle />
  );

  return (
    <section
      id="comments-inbox"
      className="cm-section cm-section--inbox border-t border-line"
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

        <div className="cm-inbox">
          <div className="cm-inbox__queue">
            <div className="cm-inbox__toolbar">
              <div
                className="cm-inbox__tabs"
                role="tablist"
                aria-label={t("tabsLabel")}
              >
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
                      <span className="cm-inbox__tab-label">
                        {t(`statuses.${id}`)}
                      </span>
                      <span className="cm-inbox__tab-count">
                        {t(`summary.${id}`)}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div
                className="cm-inbox__pills"
                role="group"
                aria-label={t("platformsLabel")}
              >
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
                      <PlatformIcon
                        name={id}
                        alt=""
                        size={14}
                        frameClassName="h-5 w-5"
                      />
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
                  <IconTile variant="soft" size="lg" aria-hidden="true">
                    <InboxIcon />
                  </IconTile>
                  <p className="cm-inbox__empty-title">{t("emptyTitle")}</p>
                  <p className="cm-inbox__empty-body">{t("emptyBody")}</p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={clearFilters}
                  >
                    {t("clearFilters")}
                  </Button>
                </div>
              ) : (
                <ul className="cm-inbox__list" aria-label={t("listLabel")}>
                  {rows.map((item) => {
                    const selected =
                      activeId === item.id ||
                      (wide && activeId === null && desktopItem?.id === item.id);
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          className={cn(
                            "cm-inbox__row",
                            selected && "is-on",
                            `is-${item.platform.replace("-business", "")}`,
                          )}
                          aria-current={selected ? "true" : undefined}
                          aria-haspopup={wide ? undefined : "dialog"}
                          aria-expanded={wide ? undefined : selected}
                          onClick={() => openRow(item)}
                        >
                          <span className="cm-inbox__thumb">
                            <Image
                              src={item.image}
                              alt=""
                              fill
                              className="cm-inbox__thumb-image"
                              sizes="56px"
                            />
                            <PlatformIcon
                              name={item.platform}
                              alt=""
                              size={12}
                              frameClassName="cm-inbox__thumb-platform"
                            />
                          </span>
                          <span className="cm-inbox__main">
                            <span className="cm-inbox__meta">
                              <span className="cm-inbox__name">
                                {t(`items.${item.id}.sender`)}
                              </span>
                              {"stars" in item ? (
                                <Stars count={item.stars} label={t("drawer.stars", { count: item.stars })} />
                              ) : null}
                              <Badge
                                variant={STATUS_BADGE[item.status]}
                                radius="full"
                              >
                                {t(`statuses.${item.status}`)}
                              </Badge>
                              <span className="cm-inbox__time">
                                {t(`items.${item.id}.time`)}
                              </span>
                            </span>
                            <span className="cm-inbox__post-line">
                              {t(`items.${item.id}.post`)}
                            </span>
                            <span className="cm-inbox__text">
                              {t(`items.${item.id}.text`)}
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
            <p className="sr-only" aria-live="polite">
              {t("filterStatus", { count: rows.length })}
            </p>
          </div>

          <aside className="cm-inbox__detail" aria-label={t("drawer.hint")}>
            {wide ? thread : null}
          </aside>
        </div>

        <Sheet
          open={!wide && activeVisible}
          onOpenChange={(open) => {
            if (!open) setActiveId(null);
          }}
        >
          <SheetContent
            side="bottom"
            closeLabel={t("drawer.close")}
            className="max-h-[min(85vh,40rem)] overflow-y-auto sm:max-w-md"
          >
            {!wide && activeVisible ? (
              <>
                <SheetHeader>
                  <SheetTitle>{t(`items.${active!.id}.sender`)}</SheetTitle>
                  <SheetDescription>{t("drawer.hint")}</SheetDescription>
                </SheetHeader>
                <div className="px-4 pb-4">{thread}</div>
              </>
            ) : null}
          </SheetContent>
        </Sheet>
      </Container>
    </section>
  );
}

function InboxIdle() {
  const t = useTranslations("CommentsProductPage.inbox");
  return (
    <div className="cm-inbox__idle">
      <IconTile variant="soft" size="lg" aria-hidden="true" className="text-primary">
        <MessageSquareTextIcon />
      </IconTile>
      <p className="cm-inbox__idle-title">{t("drawer.selectTitle")}</p>
      <p className="cm-inbox__idle-body">{t("drawer.selectBody")}</p>
    </div>
  );
}

function ThreadPanel({
  item,
  draft,
  setDraft,
  reply,
  replyIsAgent,
  onSend,
}: {
  item: Item;
  draft: string;
  setDraft: (value: string) => void;
  reply: string;
  replyIsAgent: boolean;
  onSend: (message: string) => void;
}) {
  const t = useTranslations("CommentsProductPage.inbox");

  return (
    <div className="cm-inbox__thread">
      <div className="cm-inbox__post">
        <div className="cm-inbox__post-media">
          <Image
            src={item.image}
            alt=""
            fill
            className="cm-inbox__post-image"
            sizes="96px"
          />
        </div>
        <div className="min-w-0">
          <p className="cm-inbox__post-label">{t("drawer.postContext")}</p>
          <p className="cm-inbox__post-title">{t(`items.${item.id}.post`)}</p>
          <div className="cm-inbox__post-platform">
            <PlatformIcon
              name={item.platform}
              alt=""
              size={14}
              frameClassName="h-5 w-5"
            />
            <span>{t(`platforms.${item.platform}`)}</span>
          </div>
        </div>
      </div>

      <article className="cm-inbox__bubble">
        <header className="cm-inbox__bubble-head">
          <IconTile variant="outline" size="sm" aria-hidden="true">
            <UserRoundIcon />
          </IconTile>
          <div className="min-w-0">
            <p className="cm-inbox__bubble-name">
              {t(`items.${item.id}.sender`)}
            </p>
            <p className="cm-inbox__bubble-meta">
              {t(`items.${item.id}.time`)}
              {"stars" in item ? (
                <>
                  {" · "}
                  <Stars
                    count={item.stars}
                    label={t("drawer.stars", { count: item.stars })}
                  />
                </>
              ) : null}
            </p>
          </div>
          <Badge variant={STATUS_BADGE[item.status]} radius="full">
            {t(`statuses.${item.status}`)}
          </Badge>
        </header>
        <p className="cm-inbox__bubble-text">{t(`items.${item.id}.text`)}</p>
      </article>

      {reply ? (
        <article className="cm-inbox__bubble is-reply">
          <header className="cm-inbox__bubble-head">
            <IconTile
              variant="soft"
              size="sm"
              aria-hidden="true"
              className="text-primary"
            >
              {replyIsAgent ? <UserRoundIcon /> : <SparklesIcon />}
            </IconTile>
            <p className="cm-inbox__bubble-name">
              {replyIsAgent ? t("drawer.agent") : t("drawer.bot")}
            </p>
          </header>
          <p className="cm-inbox__bubble-text">{reply}</p>
        </article>
      ) : null}

      {item.status === "hidden" ? (
        <p className="cm-inbox__note">{t("drawer.hiddenNote")}</p>
      ) : (
        <form
          className="cm-inbox__composer"
          onSubmit={(event) => {
            event.preventDefault();
            const message = draft.trim();
            if (!message) return;
            onSend(message);
          }}
        >
          <label className="sr-only" htmlFor={`comments-quick-reply-${item.id}`}>
            {t("drawer.placeholder")}
          </label>
          <textarea
            id={`comments-quick-reply-${item.id}`}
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
  );
}

function Stars({ count, label }: { count: number; label: string }) {
  return (
    <span className="cm-inbox__stars" aria-label={label}>
      {Array.from({ length: 5 }, (_, index) => (
        <StarIcon
          key={index}
          className={index < count ? "is-on" : undefined}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}
