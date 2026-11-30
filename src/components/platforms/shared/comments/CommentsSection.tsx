import {
  EyeOffIcon,
  MessageCircleIcon,
  ShieldIcon,
  SparklesIcon,
  Trash2Icon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";
import "./comments-theme.css";

export type CommentsNamespace = "PlatformInstagram" | "PlatformMessenger";

type ModRow = {
  user: string;
  text: string;
  action: string;
};

type CommentsConfig = {
  titleId: string;
  /** Existing platform CSS prefixes: ig-cm / ms-cm */
  prefix: "ig-cm" | "ms-cm";
  showPostHeader: boolean;
};

const CONFIG: Record<CommentsNamespace, CommentsConfig> = {
  PlatformInstagram: {
    titleId: "ig-cm-title",
    prefix: "ig-cm",
    showPostHeader: false,
  },
  PlatformMessenger: {
    titleId: "ms-cm-title",
    prefix: "ms-cm",
    showPostHeader: true,
  },
};

type CommentsSectionProps = {
  namespace: CommentsNamespace;
};

export async function CommentsSection({ namespace }: CommentsSectionProps) {
  const t = await getTranslations(`${namespace}.comments`);
  const tm = await getTranslations(`${namespace}.moderation`);
  const config = CONFIG[namespace];
  const p = config.prefix;
  const rows = tm.raw("widget.rows") as ModRow[];
  const scene = t.raw("widget.scenes.price") as {
    user: string;
    comment: string;
    reply: string;
    badge: string;
  };

  return (
    <section
      id="comments"
      className={cn("pf-cm", p, "border-t border-line")}
      aria-labelledby={config.titleId}
    >
      <Container className="section">
        <header className="mx-auto max-w-3xl text-center">
          <p className="eyebrow pf-cm__eyebrow inline-flex items-center justify-center gap-2">
            <MessageCircleIcon className="h-3.5 w-3.5" />
            {t("eyebrow")}
          </p>
          <h2 id={config.titleId} className="heading-section mt-3">
            {t("title")}
          </h2>
          <p className={cn(`${p}__subtitle`, "text-body mt-4")}>
            {t("subtitle")}
          </p>
        </header>

        <div className={`${p}__bento`}>
          <article className={`${p}__tile is-reply`}>
            <div className={`${p}__tile-copy`}>
              <p className={`${p}__tile-eyebrow`}>
                <SparklesIcon className="h-3.5 w-3.5" />
                {t("tiles.reply.eyebrow")}
              </p>
              <h3 className={`${p}__tile-title`}>{t("tiles.reply.title")}</h3>
              <p className={`${p}__tile-desc`}>{t("tiles.reply.desc")}</p>
            </div>

            <div className={`${p}__reply`}>
              {config.showPostHeader ? (
                <div className={`${p}__post`}>
                  <span className={`${p}__avatar`}>
                    {t("widget.brand").slice(0, 1)}
                  </span>
                  <span className="min-w-0">
                    <strong>{t("widget.brand")}</strong>
                    <small>{t("widget.postLabel")}</small>
                  </span>
                </div>
              ) : null}
              <div className={`${p}__reply-comment`}>
                <span className={`${p}__avatar`}>
                  {scene.user.slice(0, 1)}
                </span>
                <div className="min-w-0">
                  <p className={`${p}__reply-user`}>{scene.user}</p>
                  <p className={`${p}__reply-text`}>{scene.comment}</p>
                </div>
              </div>
              <div className={`${p}__reply-ai`}>
                <p className={`${p}__reply-ai-label`}>
                  <SparklesIcon className="h-3.5 w-3.5" />
                  {t("widget.aiLabel")}
                </p>
                <p>{scene.reply}</p>
              </div>
              <p className={`${p}__reply-badge`}>{scene.badge}</p>
            </div>
          </article>

          <article className={`${p}__tile is-queue`}>
            <div className={`${p}__tile-copy`}>
              <p className={`${p}__tile-eyebrow`}>
                <ShieldIcon className="h-3.5 w-3.5" />
                {t("tiles.queue.eyebrow")}
              </p>
              <h3 className={`${p}__tile-title`}>{t("tiles.queue.title")}</h3>
              <p className={`${p}__tile-desc`}>{t("tiles.queue.desc")}</p>
            </div>

            <div className={`${p}__queue`}>
              <p className={`${p}__queue-title`}>{tm("widget.title")}</p>
              <ul className={`${p}__queue-list`}>
                {rows.map((row) => (
                  <li key={`${row.user}-${row.text}`}>
                    <span className="min-w-0">
                      <strong>{row.user}</strong>
                      <small>{row.text}</small>
                    </span>
                    <em>{row.action}</em>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className={`${p}__tile is-action`}>
            <span className={`${p}__action-ico`}>
              <EyeOffIcon className="h-4 w-4" />
            </span>
            <h3 className={`${p}__tile-title`}>{tm("items.hide.title")}</h3>
            <p className={`${p}__tile-desc`}>{tm("items.hide.body")}</p>
          </article>

          <article className={`${p}__tile is-action`}>
            <span className={`${p}__action-ico`}>
              <Trash2Icon className="h-4 w-4" />
            </span>
            <h3 className={`${p}__tile-title`}>{tm("items.delete.title")}</h3>
            <p className={`${p}__tile-desc`}>{tm("items.delete.body")}</p>
          </article>
        </div>
      </Container>
    </section>
  );
}
