"use client";

import { useState } from "react";
import { ShieldCheckIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { cn } from "@/lib/utils";

import "./comments-section.css";
import "./comments-moderation.css";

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

  return (
    <section
      id="comments-moderation"
      className="cm-section border-t border-line"
      aria-labelledby="comments-moderation-title"
    >
      <Container className="section">
        <header className="cm-section__header">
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
          <article className={cn("cm-mod__card", igHidden && "is-hidden", igDeleted && "is-deleted")}>
            <CardHead icon="instagram" title={t("cards.instagram.title")} />
            <p className="text-sm leading-6">{t("cards.instagram.body")}</p>
            <p className="cm-mod__note">{t("cards.instagram.note")}</p>
            <Status
              hidden={igHidden}
              deleted={igDeleted}
              hiddenLabel={t("states.hidden")}
              deletedLabel={t("states.deleted")}
            />
            <div className="cm-mod__actions">
              <Button type="button" size="sm" variant="outline" disabled={igDeleted} onClick={() => setIgHidden((value) => !value)}>
                {igHidden ? t("actions.unhide") : t("actions.hide")}
              </Button>
              <Button type="button" size="sm" variant="destructive" disabled={igDeleted} onClick={() => setIgDeleted(true)}>
                {t("actions.delete")}
              </Button>
            </div>
          </article>

          <article className={cn("cm-mod__card", fbHidden && "is-hidden", fbDeleted && "is-deleted")}>
            <CardHead icon="facebook" title={t("cards.facebook.title")} />
            <p className="text-sm leading-6">{t("cards.facebook.body")}</p>
            <p className="cm-mod__note">{t("cards.facebook.note")}</p>
            {fbReplied ? <p className="cm-mod__reply">{t("cards.facebook.replyText")}</p> : null}
            <Status
              hidden={fbHidden}
              deleted={fbDeleted}
              extra={fbReplied ? t("states.replied") : null}
              hiddenLabel={t("states.hidden")}
              deletedLabel={t("states.deleted")}
            />
            <div className="cm-mod__actions">
              <Button type="button" size="sm" variant="outline" disabled={fbDeleted || fbHidden} onClick={() => setFbReplied(true)}>
                {t("actions.reply")}
              </Button>
              <Button type="button" size="sm" variant="outline" disabled={fbDeleted} onClick={() => setFbHidden((value) => !value)}>
                {fbHidden ? t("actions.unhide") : t("actions.hide")}
              </Button>
              <Button type="button" size="sm" variant="destructive" disabled={fbDeleted} onClick={() => setFbDeleted(true)}>
                {t("actions.delete")}
              </Button>
            </div>
          </article>

          <article className="cm-mod__card">
            <CardHead icon="google-business" title={t("cards.google.title")} />
            <p className="text-sm leading-6">
              <span aria-label={t("cards.google.starsLabel")}>★★☆☆☆ </span>
              {t("cards.google.body")}
            </p>
            <p className="cm-mod__note">{t("cards.google.note")}</p>
            {googleReply ? <p className="cm-mod__reply">{googleReply}</p> : (
              <p className="cm-mod__note">{t("states.replyCleared")}</p>
            )}
            {flagged ? <span className="cm-badge is-awaiting">{t("states.flagged")}</span> : null}
            {editing ? (
              <form
                className="cm-mod__editor"
                onSubmit={(event) => {
                  event.preventDefault();
                  setGoogleReply(draft.trim());
                  setEditing(false);
                }}
              >
                <label className="sr-only" htmlFor="google-reply-draft">{t("actions.editReply")}</label>
                <textarea
                  id="google-reply-draft"
                  rows={3}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                />
                <Button type="submit" size="sm">{t("actions.saveReply")}</Button>
              </form>
            ) : null}
            <div className="cm-mod__actions">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  setDraft(googleReply);
                  setEditing(true);
                }}
              >
                {t("actions.editReply")}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={!googleReply}
                onClick={() => {
                  setGoogleReply("");
                  setDraft("");
                  setEditing(false);
                }}
              >
                {t("actions.deleteReply")}
              </Button>
              <Button type="button" size="sm" variant="outline" aria-pressed={flagged} onClick={() => setFlagged(true)}>
                {t("actions.flag")}
              </Button>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}

function CardHead({ icon, title }: { icon: string; title: string }) {
  return (
    <div className="cm-mod__head">
      <PlatformIcon name={icon} alt="" size={22} frameClassName="h-8 w-8" />
      <h3 className="text-sm font-semibold">{title}</h3>
    </div>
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
      {hidden && !deleted ? <span className="cm-badge is-hidden">{hiddenLabel}</span> : null}
      {extra ? <span className="cm-badge is-replied">{extra}</span> : null}
    </p>
  );
}
