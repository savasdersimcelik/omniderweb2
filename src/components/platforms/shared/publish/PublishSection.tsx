import Image from "next/image";
import { CalendarDaysIcon, FilePenLineIcon, KeyRoundIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";
import "./publish-theme.css";

export type PublishNamespace = "PlatformInstagram" | "PlatformMessenger";

const ITEMS = [
  { key: "calendar", Icon: CalendarDaysIcon },
  { key: "draft", Icon: FilePenLineIcon },
  { key: "scope", Icon: KeyRoundIcon },
] as const;

type PublishConfig = {
  titleId: string;
  /** Existing platform CSS prefixes: ig-publish / ms-publish */
  prefix: "ig-publish" | "ms-publish";
  iconClass: "ig-ico" | "ms-ico";
  pillClass: "ig-pill" | "ms-pill";
  preview: { mode: "image"; src: string } | { mode: "swatch" };
};

const CONFIG: Record<PublishNamespace, PublishConfig> = {
  PlatformInstagram: {
    titleId: "ig-publish-title",
    prefix: "ig-publish",
    iconClass: "ig-ico",
    pillClass: "ig-pill",
    preview: {
      mode: "image",
      src: "/images/platforms/instagram/post-2.webp",
    },
  },
  PlatformMessenger: {
    titleId: "ms-publish-title",
    prefix: "ms-publish",
    iconClass: "ms-ico",
    pillClass: "ms-pill",
    preview: { mode: "swatch" },
  },
};

type PublishSectionProps = {
  namespace: PublishNamespace;
};

export async function PublishSection({ namespace }: PublishSectionProps) {
  const t = await getTranslations(`${namespace}.publish`);
  const config = CONFIG[namespace];
  const p = config.prefix;
  const weekdays = t.raw("widget.weekdays") as string[];
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const marked = new Set([5, 12, 18, 23]);

  return (
    <section
      id="publish"
      className={cn("pf-publish", p, "border-t border-line")}
      aria-labelledby={config.titleId}
    >
      <Container className="section">
        <div className="wa-section-stack">
          <header className="mx-auto max-w-3xl text-center">
            <p className="eyebrow pf-publish__eyebrow inline-flex items-center gap-2">
              <CalendarDaysIcon className="h-4 w-4" />
              {t("eyebrow")}
            </p>
            <h2 id={config.titleId} className="heading-section mt-3">
              {t("title")}
            </h2>
            <p className="text-body mt-4">{t("subtitle")}</p>
          </header>

          <ul className="mx-auto mt-8 grid w-full max-w-5xl gap-3 md:grid-cols-3 md:gap-4">
            {ITEMS.map(({ key, Icon }) => (
              <li
                key={key}
                className="flex gap-3 rounded-2xl bg-white/70 px-4 py-3.5 ring-1 ring-line"
              >
                <span className={cn(config.iconClass, "mt-0.5")}>
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-ink">
                    {t(`items.${key}.title`)}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-ink-subtle">
                    {t(`items.${key}.body`)}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div
            className={cn(
              "mx-auto mt-8 w-full max-w-5xl",
              p === "ig-publish" && "ig-publish__stage",
            )}
          >
            <div className={`${p}__widget`}>
              <header className="flex items-center justify-between border-b border-line px-4 py-3.5 sm:px-6">
                <p className="text-sm font-semibold text-ink sm:text-base">
                  {t("widget.month")}
                </p>
                <span className={config.pillClass}>{t("widget.scheduled")}</span>
              </header>
              <div className="grid grid-cols-7 gap-1.5 px-4 pt-4 text-center text-xs font-semibold text-ink-faint sm:gap-2 sm:px-6 sm:text-sm">
                {weekdays.map((day) => (
                  <span key={day}>{day}</span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1.5 p-4 sm:gap-2 sm:px-6 sm:pb-5">
                {days.map((day) => (
                  <div
                    key={day}
                    className={
                      marked.has(day)
                        ? `${p}__day is-marked`
                        : `${p}__day`
                    }
                  >
                    <span>{day}</span>
                    {marked.has(day) ? (
                      <span className={`${p}__dot`} />
                    ) : null}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3 border-t border-line px-4 py-3.5 sm:gap-4 sm:px-6 sm:py-4">
                {config.preview.mode === "image" ? (
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-16 sm:w-16">
                    <Image
                      src={config.preview.src}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="64px"
                      unoptimized
                    />
                  </div>
                ) : (
                  <div className={`${p}__swatch`} aria-hidden />
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink sm:text-base">
                    {t("widget.caption")}
                  </p>
                  <p className="text-xs text-ink-faint sm:text-sm">
                    {t("widget.draft")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
