"use client";

import { useState } from "react";
import Image from "next/image";
import {
  BotIcon,
  CheckIcon,
  LayersIcon,
  MessageSquareIcon,
  ScanSearchIcon,
  SparklesIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { IconTile } from "@/components/reui/icon-tile";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

import "./comments-section.css";
import "./comments-ai.css";

const STAGES = [
  { id: "comment", Icon: MessageSquareIcon },
  { id: "vision", Icon: ScanSearchIcon },
  { id: "reply", Icon: BotIcon },
] as const;

type StageId = (typeof STAGES)[number]["id"];

const FACTS = [
  {
    id: "mode",
    Icon: SparklesIcon,
    badge: "primary-light" as const,
    highlight: "modeAi" as const,
    chips: ["modeAi", "modeStatic"] as const,
  },
  {
    id: "model",
    Icon: BotIcon,
    badge: "info-light" as const,
    highlight: "modelTenant" as const,
    chips: ["modelTenant", "modelSystem"] as const,
  },
  {
    id: "depth",
    Icon: LayersIcon,
    badge: "success-light" as const,
    highlight: "topLabel" as const,
    chips: ["topLabel", "depthChip"] as const,
  },
] as const;

export function CommentsAiAutoReplySection() {
  const t = useTranslations("CommentsProductPage.ai");
  const [stage, setStage] = useState<StageId>("vision");

  const factBody = (id: (typeof FACTS)[number]["id"]) => {
    if (id === "mode") return t("modeBody");
    if (id === "model") return t("modelBody");
    return t("depthBody");
  };

  const chipLabel = (key: (typeof FACTS)[number]["chips"][number]) => {
    if (key === "depthChip") return t("depthValue", { value: 1 });
    return t(key);
  };

  const showScan = stage === "vision" || stage === "reply";
  const showReply = stage === "reply";

  return (
    <section
      id="comments-ai"
      className="cm-section cm-section--ai border-t border-line"
      aria-labelledby="comments-ai-title"
    >
      <Container className="section">
        <header className="section-intro cm-section__header">
          <div>
            <p className="wa-section-label">
              <SparklesIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="comments-ai-title" className="heading-section mt-3">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="cm-ai motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none">
          <div className="cm-ai__layout">
            <div className="cm-ai__copy">
              <p className="cm-ai__lead">{t("flowLead")}</p>
              <div
                className="cm-ai__stages"
                role="tablist"
                aria-label={t("settingsLabel")}
              >
                {STAGES.map(({ id, Icon }, index) => {
                  const selected = stage === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      id={`comments-ai-${id}`}
                      aria-selected={selected}
                      aria-controls="comments-ai-panel"
                      className={cn("cm-ai__stage", selected && "is-on")}
                      onClick={() => setStage(id)}
                    >
                      <span className="cm-ai__stage-index" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <IconTile
                        variant={selected ? "elevated" : "soft"}
                        size="sm"
                        aria-hidden="true"
                        className="cm-ai__stage-tile"
                      >
                        <Icon />
                      </IconTile>
                      <span className="min-w-0">
                        <span className="cm-ai__stage-name">
                          {t(`stages.${id}`)}
                        </span>
                        <span className="cm-ai__stage-copy">{t(`steps.${id}`)}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              id="comments-ai-panel"
              role="tabpanel"
              aria-labelledby={`comments-ai-${stage}`}
              className="cm-ai__media"
            >
              <div className="cm-ai__preview" aria-label={t("previewLabel")}>
                <div className="cm-ai__post">
                  <div className="cm-ai__post-head">
                    <span className="cm-ai__avatar" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="cm-ai__handle">{t("preview.handle")}</p>
                      <p className="cm-ai__meta">{t("preview.postedAgo")}</p>
                    </div>
                  </div>

                  <div
                    className={cn(
                      "cm-ai__shot",
                      showScan && "is-scanning",
                      stage === "reply" && "is-done",
                    )}
                  >
                    <Image
                      src="/images/products/comments/ai-vision-product.jpg"
                      alt={t("preview.captionTitle")}
                      fill
                      className="object-cover"
                      sizes="(min-width: 900px) 240px, 85vw"
                    />
                    {showScan ? (
                      <>
                        <span className="cm-ai__scan-line" aria-hidden="true" />
                        <span className="cm-ai__scan-chip">{t("preview.scan")}</span>
                      </>
                    ) : null}
                  </div>

                  <p className="cm-ai__caption-text">
                    <strong>{t("preview.captionTitle")}</strong>{" "}
                    {t("preview.captionBody")}
                  </p>
                  <p className="cm-ai__likes">{t("preview.likes")}</p>
                </div>

                <div className="cm-ai__thread">
                  <div className="cm-ai__thread-head">
                    <span>{t("preview.commentsTitle")}</span>
                    <Badge variant="secondary" radius="full">
                      {t("preview.commentCount")}
                    </Badge>
                  </div>

                  <div
                    key={stage}
                    className="cm-ai__thread-body motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none"
                  >
                    <article className="cm-ai__comment">
                      <span className="cm-ai__avatar is-user" aria-hidden="true">
                        MR
                      </span>
                      <div className="min-w-0">
                        <p className="cm-ai__comment-meta">
                          <strong>{t("preview.author")}</strong>
                          <span>{t("preview.timeAgo")}</span>
                        </p>
                        <p className="cm-ai__comment-body">{t("preview.comment")}</p>
                      </div>
                    </article>

                    {showReply ? (
                      <article className="cm-ai__reply" aria-live="polite">
                        <div className="cm-ai__reply-head">
                          <SparklesIcon aria-hidden="true" />
                          <Badge variant="primary-light" radius="full">
                            {t("preview.badge")}
                          </Badge>
                          <span>{t("preview.justNow")}</span>
                        </div>
                        <p className="cm-ai__reply-body">
                          {t.rich("preview.visualReplyRich", {
                            highlight: (chunks) => (
                              <span className="cm-ai__reply-hit">{chunks}</span>
                            ),
                          })}
                        </p>
                        <p className="cm-ai__reply-status">
                          <CheckIcon aria-hidden="true" />
                          {t("preview.ready")}
                        </p>
                      </article>
                    ) : stage === "vision" ? (
                      <p className="cm-ai__thinking" role="status">
                        <ScanSearchIcon aria-hidden="true" />
                        {t("thinking")}
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ul className="cm-ai__facts">
            {FACTS.map(({ id, Icon, badge, highlight, chips }) => (
              <li key={id}>
                <Card className={cn("cm-ai__fact", `is-${id}`)}>
                  <CardHeader className="cm-ai__fact-head">
                    <IconTile
                      variant="soft"
                      size="lg"
                      aria-hidden="true"
                      className="cm-ai__fact-tile"
                    >
                      <Icon />
                    </IconTile>
                    <Badge variant={badge} radius="full">
                      {chipLabel(highlight)}
                    </Badge>
                  </CardHeader>
                  <CardContent className="cm-ai__fact-body">
                    <CardTitle className="tracking-tight">
                      {t(`${id}Label`)}
                    </CardTitle>
                    <CardDescription className="cm-ai__fact-copy">
                      {factBody(id)}
                    </CardDescription>
                  </CardContent>
                  <CardFooter className="cm-ai__fact-foot">
                    <div className="cm-ai__fact-chips">
                      {chips.map((chip) => (
                        <span
                          key={chip}
                          className={cn(
                            "cm-ai__fact-chip",
                            chip === highlight && "is-on",
                          )}
                        >
                          {chipLabel(chip)}
                        </span>
                      ))}
                    </div>
                  </CardFooter>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
