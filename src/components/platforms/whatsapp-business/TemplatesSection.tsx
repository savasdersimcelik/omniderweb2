import {
  BadgeCheckIcon,
  ClockIcon,
  FileTextIcon,
  FolderOpenIcon,
  MegaphoneIcon,
  PackageIcon,
  RefreshCwIcon,
  ShieldCheckIcon,
  SignalIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";

const examples = [
  { category: "utility", icon: PackageIcon, status: "approved" },
  { category: "marketing", icon: MegaphoneIcon, status: "pending" },
  { category: "auth", icon: ShieldCheckIcon, status: "approved" },
] as const;

export async function TemplatesSection() {
  const t = await getTranslations("PlatformWhatsAppBusiness.templates");

  return (
    <section id="templates" className="wa-library border-y border-line" aria-labelledby="wa-templates-title">
      <Container className="section">
        <header className="section-intro mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="wa-section-label">
            <FileTextIcon aria-hidden="true" />
            {t("eyebrow")}
          </p>
          <h2 id="wa-templates-title" className="heading-section mt-3 text-balance">
            {t("titleLine1")} {t("titleLine2")}
          </h2>
          <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>
        </header>

        <div className="wa-library__panel">
          <div className="wa-library__cover">
            <FolderOpenIcon className="wa-library__folder" strokeWidth={1.3} aria-hidden="true" />
            <div>
              <h3>{t("library")}</h3>
              <p>{t("libraryDescription")}</p>
            </div>
            <div className="wa-library__sync">
              <RefreshCwIcon size={17} aria-hidden="true" />
              <span>{t("sync")}</span>
            </div>
          </div>
          <ul className="wa-library__entries">
            {examples.map(({ category, icon: Icon, status }) => {
              const StatusIcon = status === "approved" ? BadgeCheckIcon : ClockIcon;
              return (
                <li key={category} className="wa-library__entry">
                  <Icon className="wa-library__icon" size={20} aria-hidden="true" />
                  <div>
                    <p className="wa-library__category">{t(`categories.${category}`)}</p>
                    <h4>{t(`examples.${category}.name`)}</h4>
                    <p className="wa-library__message">{t(`examples.${category}.message`)}</p>
                    <div className="wa-library__meta">
                      <span className="wa-library__status" data-status={status}>
                        <StatusIcon size={14} aria-hidden="true" />{t(`status.${status}`)}
                      </span>
                      {category === "utility" && (
                        <span><SignalIcon size={14} aria-hidden="true" />{t("status.quality")}</span>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
