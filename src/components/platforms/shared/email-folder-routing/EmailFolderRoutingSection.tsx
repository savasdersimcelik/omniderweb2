import {
  ArrowRightIcon, FolderKanbanIcon, FolderOpenIcon, InboxIcon, KeyRoundIcon,
  MailIcon, MessagesSquareIcon, ReceiptTextIcon, ShieldAlertIcon,
  ShieldCheckIcon, SparklesIcon, TagsIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import "./email-folder-routing-theme.css";

export type EmailFolderRoutingNamespace = "PlatformEmail" | "PlatformGmail" | "PlatformOutlook";

const EXAMPLES = [
  { key: "finance", Icon: ReceiptTextIcon },
  { key: "verification", Icon: KeyRoundIcon },
  { key: "spam", Icon: ShieldAlertIcon },
  { key: "uncategorized", Icon: InboxIcon },
] as const;

const FEATURES = [
  { key: "auto", Icon: SparklesIcon },
  { key: "catalog", Icon: FolderKanbanIcon },
  { key: "custom", Icon: TagsIcon },
  { key: "safe", Icon: ShieldCheckIcon },
] as const;

const TITLE_IDS = {
  PlatformEmail: "em-fold-title",
  PlatformGmail: "gm-fold-title",
  PlatformOutlook: "ol-fold-title",
};

export function EmailFolderRoutingSection({ namespace }: { namespace: EmailFolderRoutingNamespace }) {
  const t = useTranslations(`${namespace}.folderRouting`);
  return (
    <section id="folder-routing" className="wa-fold border-t border-line" aria-labelledby={TITLE_IDS[namespace]}>
      <Container className="section">
        <header className="section-intro routing-intro">
          <div>
            <p className="wa-section-label"><FolderOpenIcon aria-hidden="true" />{t("eyebrow")}</p>
            <h2 id={TITLE_IDS[namespace]} className="heading-section mt-3 text-balance">{t("title")}</h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <figure className="routing-ledger">
          <div className="routing-showcase">
            <div className="routing-archive">
              <div className="routing-file">
                <div className="routing-paper">
                  <div className="routing-sender">
                    <MailIcon size={16} aria-hidden="true" />
                    {t("scenes.orders.from")}
                  </div>
                  <strong>{t("scenes.orders.subject")}</strong>
                  <p>{t("scenes.orders.preview")}</p>
                </div>
                <div className="routing-pocket">
                  <span><FolderOpenIcon size={18} aria-hidden="true" />{t("folders.orders.name")}</span>
                  <small>{t("folders.orders.desc")}</small>
                </div>
              </div>
            </div>
            <div className="routing-index">
              <div className="routing-index-head">
                <h3>{t("board.kicker")}</h3>
                <span className="routing-brand"><SparklesIcon size={14} aria-hidden="true" />{t("board.ai")}</span>
              </div>
              <ul className="routing-examples">
                {EXAMPLES.map(({ key, Icon }) => (
                  <li key={key}>
                    <div className="routing-message">
                      <small>{t(`scenes.${key}.from`)}</small>
                      <span>{t(`scenes.${key}.subject`)}</span>
                    </div>
                    <span className="routing-connector" aria-hidden="true"><ArrowRightIcon size={13} /></span>
                    <span className="routing-destination"><Icon size={15} aria-hidden="true" />{t(`folders.${key}.name`)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <figcaption><MessagesSquareIcon size={16} aria-hidden="true" />{t("board.caption")}</figcaption>
        </figure>
        <ul className="routing-features">
          {FEATURES.map(({ key, Icon }) => (
            <li key={key}>
              <Icon size={20} aria-hidden="true" />
              <h3>{t(`points.${key}.title`)}</h3>
              <p>{t(`points.${key}.body`)}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
