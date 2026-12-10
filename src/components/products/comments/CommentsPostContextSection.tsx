"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ExternalLinkIcon,
  ImagesIcon,
  LayoutTemplateIcon,
  SparklesIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { IconTile } from "@/components/reui/icon-tile";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { cn } from "@/lib/utils";

import "./comments-section.css";
import "./comments-context.css";

const POSTS = [
  {
    id: "reels",
    platform: "instagram",
    badge: "primary-light" as const,
  },
  {
    id: "ad",
    platform: "facebook",
    badge: "info-light" as const,
  },
  {
    id: "place",
    platform: "google-business",
    badge: "warning-light" as const,
  },
] as const;

type PostId = (typeof POSTS)[number]["id"];

export function CommentsPostContextSection() {
  const t = useTranslations("CommentsProductPage.context");
  const [activeId, setActiveId] = useState<PostId>("reels");
  const [rules, setRules] = useState<Record<PostId, boolean>>({
    reels: true,
    ad: false,
    place: true,
  });
  const [notice, setNotice] = useState("");

  const active = POSTS.find((post) => post.id === activeId) ?? POSTS[0];
  const ruleOn = rules[active.id];

  return (
    <section
      id="comments-context"
      className="cm-section cm-section--context border-t border-line"
      aria-labelledby="comments-context-title"
    >
      <Container className="section">
        <p className="sr-only" aria-live="polite">
          {notice}
        </p>

        <div className="cm-split">
          <div className="cm-copy">
            <header className="section-intro">
              <p className="wa-section-label">
                <ImagesIcon aria-hidden="true" />
                {t("eyebrow")}
              </p>
              <h2 id="comments-context-title" className="heading-section mt-3">
                {t("title")}
              </h2>
              <p className="text-body text-pretty mt-3">{t("subtitle")}</p>
            </header>

            <div
              className="cm-context__tabs"
              role="tablist"
              aria-label={t("tabsLabel")}
            >
              {POSTS.map(({ id, platform, badge }) => {
                const selected = active.id === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={cn("cm-context__tab", selected && "is-on")}
                    onClick={() => setActiveId(id)}
                  >
                    <PlatformIcon
                      name={platform}
                      alt=""
                      size={16}
                      frameClassName="h-7 w-7"
                    />
                    <span className="min-w-0 flex-1 text-left">
                      <span className="block truncate text-xs font-semibold text-foreground">
                        {t(`posts.${id}.label`)}
                      </span>
                      <span className="block truncate text-[11px] text-muted-foreground">
                        {t(`posts.${id}.handle`)}
                      </span>
                    </span>
                    <Badge variant={badge} radius="full" size="sm">
                      {t(`posts.${id}.hint`)}
                    </Badge>
                  </button>
                );
              })}
            </div>

            <div className="cm-context__detail">
              <p className="cm-context__summary">
                {t(`posts.${active.id}.body`)}
              </p>

              <button
                type="button"
                className={cn("cm-context__rule", ruleOn && "is-on")}
                aria-pressed={ruleOn}
                onClick={() =>
                  setRules((current) => ({
                    ...current,
                    [active.id]: !current[active.id],
                  }))
                }
              >
                <IconTile
                  variant={ruleOn ? "soft" : "outline"}
                  size="sm"
                  aria-hidden="true"
                  className="cm-context__rule-tile"
                >
                  <SparklesIcon />
                </IconTile>
                <span className="cm-context__rule-copy min-w-0">
                  <strong>{t("ruleLabel")}</strong>
                  <span>
                    {ruleOn ? t(`posts.${active.id}.rule`) : t("ruleOff")}
                  </span>
                </span>
                <Badge
                  variant={ruleOn ? "success-light" : "outline"}
                  radius="full"
                  className="cm-context__rule-badge"
                >
                  {ruleOn ? t("ruleOn") : t("ruleOffShort")}
                </Badge>
              </button>

              <ButtonGroup className="cm-context__btn-group">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="cm-context__btn"
                  onClick={() => setNotice(t("openedStudio"))}
                >
                  <LayoutTemplateIcon aria-hidden="true" />
                  {t("studio")}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="cm-context__btn"
                  onClick={() => setNotice(t("openedPost"))}
                >
                  <ExternalLinkIcon aria-hidden="true" />
                  {t("openPost")}
                </Button>
              </ButtonGroup>
            </div>
          </div>

          <article className="cm-visual-frame" aria-label={t(`posts.${active.id}.label`)}>
            <Image
              src="/images/products/comments/post-studio-showcase.jpg"
              alt={t(`posts.${active.id}.imageAlt`)}
              width={1200}
              height={900}
              className="w-full object-cover"
            />
            <div className="cm-visual-overlay">
              <div className="flex items-center gap-2.5 min-w-0">
                <PlatformIcon
                  name={active.platform}
                  alt=""
                  size={18}
                  frameClassName="h-8 w-8"
                />
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-foreground">
                    {t(`posts.${active.id}.title`)}
                  </p>
                  <p className="truncate text-[11px] text-muted-foreground">
                    {t(`posts.${active.id}.handle`)} · {t(`posts.${active.id}.likes`)}
                  </p>
                </div>
              </div>
              <Badge
                variant={ruleOn ? "success-light" : "outline"}
                radius="full"
                size="sm"
              >
                {ruleOn ? t("ruleOn") : t("ruleOffShort")}
              </Badge>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
