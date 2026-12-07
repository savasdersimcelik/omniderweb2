import { CalendarDaysIcon, FilePenLineIcon, ImageIcon, KeyRoundIcon } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import "./publish-theme.css";

export type PublishNamespace = "PlatformInstagram" | "PlatformMessenger";

const features = [
  { key: "draft", Icon: FilePenLineIcon },
  { key: "calendar", Icon: CalendarDaysIcon },
  { key: "scope", Icon: KeyRoundIcon },
] as const;

// The preview uses a fixed editorial calendar with Monday as its first column.
const month = new Date(Date.UTC(2026, 10, 1));
const offset = (month.getUTCDay() + 6) % 7;
const daysInMonth = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + 1, 0)).getUTCDate();
const weeks = Array.from({ length: Math.ceil((offset + daysInMonth) / 7) }, (_, week) =>
  Array.from({ length: 7 }, (_, column) => {
    const day = week * 7 + column - offset + 1;
    return day >= 1 && day <= daysInMonth ? day : null;
  })
);
const scheduledDays = new Set([5, 12, 18, 23]);

export async function PublishSection({ namespace }: { namespace: PublishNamespace }) {
  const t = await getTranslations(`${namespace}.publish`);
  const format = await getFormatter();
  const titleId = namespace === "PlatformInstagram" ? "ig-publish-title" : "ms-publish-title";
  const weekdays = t.raw("widget.weekdays") as string[];

  return (
    <section id="publish" className="pf-publish border-t border-line" aria-labelledby={titleId}>
      <Container className="section">
        <header className="section-intro mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="wa-section-label"><CalendarDaysIcon aria-hidden="true" />{t("eyebrow")}</p>
          <h2 id={titleId} className="heading-section mt-3 text-balance">{t("title")}</h2>
          <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>
        </header>

        <div className="pf-publish__panel">
          <dl className="pf-publish__features">
            {features.map(({ key, Icon }) => (
              <div key={key}>
                <dt><Icon size={19} aria-hidden="true" />{t(`items.${key}.title`)}</dt>
                <dd>{t(`items.${key}.body`)}</dd>
              </div>
            ))}
          </dl>

          <div className="pf-publish__planner">
            <div className="pf-publish__month">
              <h3 id={`${titleId}-month`}>{format.dateTime(month, { month: "long", year: "numeric", timeZone: "UTC" })}</h3>
              <span>{t("widget.scheduled")}</span>
            </div>
            <table aria-labelledby={`${titleId}-month`}>
              <thead><tr>{weekdays.map((day) => <th key={day} scope="col">{day}</th>)}</tr></thead>
              <tbody>
                {weeks.map((week, index) => (
                  <tr key={index}>
                    {week.map((day, column) => (
                      <td key={column}>
                        {day && (
                          <span data-scheduled={scheduledDays.has(day) || undefined}>
                            {day}
                            {scheduledDays.has(day) && <span className="sr-only"> · {t("widget.scheduled")}</span>}
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="pf-publish__draft">
              <span className="pf-publish__thumbnail"><ImageIcon size={23} aria-hidden="true" /></span>
              <div><small>{t("widget.draft")}</small><strong>{t("widget.caption")}</strong></div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
