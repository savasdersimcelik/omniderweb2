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
    image: "/images/products/comments/context-reels.jpg",
    badge: "primary-light" as const,
    tone: "is-reels",
  },
  {
    id: "ad",
    platform: "facebook",
    image: "/images/products/comments/context-ad.jpg",
    badge: "info-light" as const,
    tone: "is-ad",
  },
  {
    id: "place",
    platform: "google-business",
    image: "/images/products/comments/context-place.jpg",
    badge: "warning-light" as const,
    tone: "is-place",
  },
] as const;

type PostId = (typeof POSTS)[number]["id"];

export function CommentsPostContextSection() {
  const t = useTranslations("CommentsProductPage.context");
  const [rules, setRules] = useState<Record<PostId, boolean>>({
    reels: true,
    ad: false,
    place: true,
  });
  const [notice, setNotice] = useState("");

  return (
    <section
      id="comments-context"
      className="cm-section border-t border-line"
      aria-labelledby="comments-context-title"
    >
      <Container className="section">
        <header className="section-intro cm-section__header">
          <div>
            <p className="wa-section-label">
              <ImagesIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="comments-context-title" className="heading-section mt-3">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <p className="sr-only" aria-live="polite">
          {notice}
        </p>

        <ul className="cm-context" aria-label={t("tabsLabel")}>
          {POSTS.map(({ id, platform, image, badge, tone }) => {
            const ruleOn = rules[id];
            return (
              <li key={id}>
                <article className={cn("cm-context__card", tone)}>
                  <header className="cm-context__head">
                    <PlatformIcon
                      name={platform}
                      alt=""
                      size={18}
                      frameClassName="h-8 w-8"
                    />
                    <div className="cm-context__identity min-w-0">
                      <h3>{t(`posts.${id}.label`)}</h3>
                      <p>
                        {t(`posts.${id}.handle`)} · {t("preview")}
                      </p>
                    </div>
                    <Badge
                      variant={badge}
                      radius="full"
                      className="cm-context__platform-badge"
                    >
                      {t(`posts.${id}.hint`)}
                    </Badge>
                  </header>

                  <div className="cm-context__media">
                    <Image
                      src={image}
                      alt={t(`posts.${id}.imageAlt`)}
                      fill
                      className="cm-context__image"
                      sizes="(min-width: 900px) 22vw, (min-width: 640px) 45vw, 90vw"
                      priority={false}
                    />
                    <div className="cm-context__media-copy">
                      <p className="cm-context__media-title">
                        {t(`posts.${id}.title`)}
                      </p>
                      <p className="cm-context__media-caption">
                        {t(`posts.${id}.caption`)}
                      </p>
                    </div>
                  </div>

                  <div className="cm-context__meta">
                    <span>{t(`posts.${id}.likes`)}</span>
                  </div>

                  <p className="cm-context__summary">{t(`posts.${id}.body`)}</p>

                  <button
                    type="button"
                    className={cn("cm-context__rule", ruleOn && "is-on")}
                    aria-pressed={ruleOn}
                    onClick={() =>
                      setRules((current) => ({
                        ...current,
                        [id]: !current[id],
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
                        {ruleOn ? t(`posts.${id}.rule`) : t("ruleOff")}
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

                  <footer className="cm-context__foot">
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
                  </footer>
                </article>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
