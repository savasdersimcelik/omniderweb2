import { EyeOffIcon, MessageCircleIcon, SparklesIcon, Trash2Icon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import "./comments-theme.css";

export type CommentsNamespace = "PlatformInstagram" | "PlatformMessenger";

const moderationActions = [
  { key: "hide", icon: EyeOffIcon },
  { key: "delete", icon: Trash2Icon },
] as const;

type ModRow = { user: string; text: string; action: string };

export async function CommentsSection({ namespace }: { namespace: CommentsNamespace }) {
  const t = await getTranslations(`${namespace}.comments`);
  const tm = await getTranslations(`${namespace}.moderation`);
  const isMessenger = namespace === "PlatformMessenger";
  const titleId = isMessenger ? "ms-cm-title" : "ig-cm-title";
  const rows = tm.raw("widget.rows") as ModRow[];

  return (
    <section id="comments" className="pf-cm border-t border-line" aria-labelledby={titleId}>
      <Container className="section">
        <header className="section-intro mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="wa-section-label"><MessageCircleIcon aria-hidden="true" />{t("eyebrow")}</p>
          <h2 id={titleId} className="heading-section mt-3 text-balance">{t("title")}</h2>
          <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>
        </header>

        <div className="pf-cm__desk">
          <article className="pf-cm__conversation">
            <h3>{t("tiles.reply.title")}</h3>
            <p className="pf-cm__intro">{t("tiles.reply.desc")}</p>
            <div className="pf-cm__thread">
              {isMessenger && (
                <p className="pf-cm__post"><strong>{t("widget.brand")}</strong> · {t("widget.postLabel")}</p>
              )}
              <p className="pf-cm__author">{t("widget.scenes.price.user")}</p>
              <p>{t("widget.scenes.price.comment")}</p>
              <blockquote>
                <span><SparklesIcon size={15} aria-hidden="true" />{t("widget.aiLabel")}</span>
                <p>{t("widget.scenes.price.reply")}</p>
              </blockquote>
            </div>
          </article>

          <article className="pf-cm__queue">
            <h3>{t("tiles.queue.title")}</h3>
            <p className="pf-cm__intro">{t("tiles.queue.desc")}</p>
            <ul>
              {rows.map((row) => (
                <li key={row.user + row.text}>
                  <div><strong>{row.user}</strong><p>{row.text}</p></div>
                  <span>{row.action}</span>
                </li>
              ))}
            </ul>
          </article>

          <dl className="pf-cm__actions">
            {moderationActions.map(({ key, icon: Icon }) => (
              <div key={key}>
                <dt><Icon size={17} aria-hidden="true" />{tm(`items.${key}.title`)}</dt>
                <dd>{tm(`items.${key}.body`)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
