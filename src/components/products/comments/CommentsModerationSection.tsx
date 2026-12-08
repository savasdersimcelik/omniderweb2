"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import {
  EyeOffIcon,
  FlagIcon,
  PencilIcon,
  ShieldCheckIcon,
  StarIcon,
  Trash2Icon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { cn } from "@/lib/utils";

import "./comments-section.css";
import "./comments-moderation.css";

const MEDIA = {
  instagram: "/images/products/comments/context-reels.jpg",
  facebook: "/images/products/comments/context-ad.jpg",
  google: "/images/products/comments/context-place.jpg",
} as const;

export function CommentsModerationSection() {
  const t = useTranslations("CommentsProductPage.moderation");
  const [igHidden, setIgHidden] = useState(false);
  const [igDeleted, setIgDeleted] = useState(false);
  const [fbHidden, setFbHidden] = useState(false);
  const [fbDeleted, setFbDeleted] = useState(false);
  const [fbReplied, setFbReplied] = useState(false);
  const [googleReply, setGoogleReply] = useState(t("google.replyDefault"));
  const [draft, setDraft] = useState(t("google.replyDefault"));
  const [editing, setEditing] = useState(false);
  const [flagged, setFlagged] = useState(false);

  const saveGoogleReply = () => {
    setGoogleReply(draft.trim());
    setEditing(false);
  };

  const cancelGoogleEdit = () => {
    setDraft(googleReply);
    setEditing(false);
  };

  return (
    <section
      id="comments-moderation"
      className="cm-section border-t border-line"
      aria-labelledby="comments-moderation-title"
    >
      <Container className="section">
        <header className="section-intro cm-section__header">
          <div>
            <p className="wa-section-label">
              <ShieldCheckIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="comments-moderation-title" className="heading-section mt-3">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="cm-mod" aria-label={t("boardLabel")}>
          <article
            className={cn(
              "cm-mod__card is-ig",
              igHidden && "is-hidden",
              igDeleted && "is-deleted",
            )}
          >
            <CardHead
              icon="instagram"
              title={t("cards.instagram.title")}
              badge={
                <Status
                  hidden={igHidden}
                  deleted={igDeleted}
                  hiddenLabel={t("states.hidden")}
                  deletedLabel={t("states.deleted")}
                />
              }
            />
            <PostMedia
              src={MEDIA.instagram}
              alt={t("cards.instagram.imageAlt")}
              title={t("cards.instagram.postTitle")}
              meta={t("cards.instagram.postMeta")}
              muted={igHidden || igDeleted}
            />
            <div className="cm-mod__main">
              <p
                className={cn(
                  "cm-mod__quote",
                  (igHidden || igDeleted) && "is-muted",
                )}
              >
                {t("cards.instagram.body")}
              </p>
              <p className="cm-mod__note">{t("cards.instagram.note")}</p>
              <p className="cm-mod__panel">
                <span>{t("cards.instagram.visibilityLabel")}</span>
                {igDeleted
                  ? t("cards.instagram.deletedDetail")
                  : igHidden
                    ? t("cards.instagram.hiddenDetail")
                    : t("cards.instagram.public")}
              </p>
            </div>
            <div className="cm-mod__actions">
              <ButtonGroup className="cm-mod__btn-group">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="cm-mod__btn"
                  disabled={igDeleted}
                  onClick={() => setIgHidden((value) => !value)}
                >
                  <EyeOffIcon aria-hidden="true" />
                  {igHidden ? t("actions.unhide") : t("actions.hide")}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="destructive"
                  className="cm-mod__btn"
                  disabled={igDeleted}
                  onClick={() => setIgDeleted(true)}
                >
                  <Trash2Icon aria-hidden="true" />
                  {t("actions.delete")}
                </Button>
              </ButtonGroup>
            </div>
          </article>

          <article
            className={cn(
              "cm-mod__card is-fb",
              fbHidden && "is-hidden",
              fbDeleted && "is-deleted",
            )}
          >
            <CardHead
              icon="facebook"
              title={t("cards.facebook.title")}
              badge={
                <Status
                  hidden={fbHidden}
                  deleted={fbDeleted}
                  extra={fbReplied ? t("states.replied") : null}
                  hiddenLabel={t("states.hidden")}
                  deletedLabel={t("states.deleted")}
                />
              }
            />
            <PostMedia
              src={MEDIA.facebook}
              alt={t("cards.facebook.imageAlt")}
              title={t("cards.facebook.postTitle")}
              meta={t("cards.facebook.postMeta")}
              muted={fbHidden || fbDeleted}
            />
            <div className="cm-mod__main">
              <p
                className={cn(
                  "cm-mod__quote",
                  (fbHidden || fbDeleted) && "is-muted",
                )}
              >
                {t("cards.facebook.body")}
              </p>
              <p className="cm-mod__note">{t("cards.facebook.note")}</p>
              <p className="cm-mod__panel">
                <span>
                  {fbReplied
                    ? t("states.replied")
                    : t("cards.facebook.awaiting")}
                </span>
                {fbReplied
                  ? t("cards.facebook.replyText")
                  : t("cards.facebook.replyEmpty")}
              </p>
            </div>
            <div className="cm-mod__actions">
              <ButtonGroup className="cm-mod__btn-group">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="cm-mod__btn"
                  disabled={fbDeleted || fbHidden}
                  onClick={() => setFbReplied(true)}
                >
                  <PencilIcon aria-hidden="true" />
                  {t("actions.reply")}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="cm-mod__btn"
                  disabled={fbDeleted}
                  onClick={() => setFbHidden((value) => !value)}
                >
                  <EyeOffIcon aria-hidden="true" />
                  {fbHidden ? t("actions.unhide") : t("actions.hide")}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="destructive"
                  className="cm-mod__btn"
                  disabled={fbDeleted}
                  onClick={() => setFbDeleted(true)}
                >
                  <Trash2Icon aria-hidden="true" />
                  {t("actions.delete")}
                </Button>
              </ButtonGroup>
            </div>
          </article>

          <article className="cm-mod__card is-google">
            <CardHead
              icon="google-business"
              title={t("cards.google.title")}
              badge={
                flagged ? (
                  <span className="cm-badge is-awaiting">
                    {t("states.flagged")}
                  </span>
                ) : null
              }
            />
            <PostMedia
              src={MEDIA.google}
              alt={t("cards.google.imageAlt")}
              title={t("cards.google.postTitle")}
              meta={t("cards.google.postMeta")}
            />
            <div className="cm-mod__main">
              <p className="cm-mod__quote">
                <Stars label={t("cards.google.starsLabel")} />
                {t("cards.google.body")}
              </p>
              <p className="cm-mod__note">{t("cards.google.note")}</p>
              {editing ? (
                <div className="cm-mod__editor">
                  <label className="sr-only" htmlFor="google-reply-draft">
                    {t("actions.editReply")}
                  </label>
                  <textarea
                    id="google-reply-draft"
                    rows={3}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                  />
                </div>
              ) : googleReply ? (
                <p className="cm-mod__panel">{googleReply}</p>
              ) : (
                <p className="cm-mod__panel">{t("states.replyCleared")}</p>
              )}
            </div>
            <div className="cm-mod__actions">
              {editing ? (
                <ButtonGroup className="cm-mod__btn-group">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="cm-mod__btn"
                    onClick={cancelGoogleEdit}
                  >
                    {t("actions.cancelEdit")}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    className="cm-mod__btn"
                    onClick={saveGoogleReply}
                  >
                    {t("actions.saveReply")}
                  </Button>
                </ButtonGroup>
              ) : (
                <ButtonGroup className="cm-mod__btn-group">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="cm-mod__btn"
                    onClick={() => {
                      setDraft(googleReply);
                      setEditing(true);
                    }}
                  >
                    <PencilIcon aria-hidden="true" />
                    {t("actions.editReply")}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    className="cm-mod__btn"
                    disabled={!googleReply}
                    onClick={() => {
                      setGoogleReply("");
                      setDraft("");
                      setEditing(false);
                    }}
                  >
                    <Trash2Icon aria-hidden="true" />
                    {t("actions.deleteReply")}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="cm-mod__btn"
                    aria-pressed={flagged}
                    disabled={flagged}
                    onClick={() => setFlagged(true)}
                  >
                    <FlagIcon aria-hidden="true" />
                    {t("actions.flag")}
                  </Button>
                </ButtonGroup>
              )}
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}

function CardHead({
  icon,
  title,
  badge,
}: {
  icon: string;
  title: string;
  badge?: ReactNode;
}) {
  return (
    <div className="cm-mod__head">
      <PlatformIcon name={icon} alt="" size={22} frameClassName="h-9 w-9" />
      <h3 className="text-sm font-semibold">{title}</h3>
      {badge ? <div className="cm-mod__status">{badge}</div> : null}
    </div>
  );
}

function PostMedia({
  src,
  alt,
  title,
  meta,
  muted = false,
}: {
  src: string;
  alt: string;
  title: string;
  meta: string;
  muted?: boolean;
}) {
  return (
    <div className={cn("cm-mod__media", muted && "is-muted")}>
      <Image
        src={src}
        alt={alt}
        fill
        className="cm-mod__image"
        sizes="(min-width: 900px) 22vw, (min-width: 640px) 45vw, 90vw"
        priority={false}
      />
      <div className="cm-mod__media-copy">
        <p className="cm-mod__media-title">{title}</p>
        <p className="cm-mod__media-meta">{meta}</p>
      </div>
    </div>
  );
}

function Stars({ label }: { label: string }) {
  return (
    <span className="cm-mod__stars" aria-label={label}>
      {Array.from({ length: 5 }, (_, index) => (
        <StarIcon
          key={index}
          className={index < 2 ? "is-on" : undefined}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

function Status({
  hidden,
  deleted,
  extra,
  hiddenLabel,
  deletedLabel,
}: {
  hidden: boolean;
  deleted: boolean;
  extra?: string | null;
  hiddenLabel: string;
  deletedLabel: string;
}) {
  if (!hidden && !deleted && !extra) return null;
  return (
    <p className="flex flex-wrap gap-1">
      {deleted ? <span className="cm-badge is-hidden">{deletedLabel}</span> : null}
      {hidden && !deleted ? (
        <span className="cm-badge is-hidden">{hiddenLabel}</span>
      ) : null}
      {extra ? <span className="cm-badge is-replied">{extra}</span> : null}
    </p>
  );
}
