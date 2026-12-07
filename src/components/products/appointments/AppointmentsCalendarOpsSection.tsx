"use client";

import { useMemo, useState } from "react";
import { CalendarDaysIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./appointments-sections.css";

const DAYS = ["mon", "tue", "wed", "thu", "fri"] as const;
const STATUSES = ["pending", "confirmed", "completed", "no_show", "cancelled"] as const;
const VIEWS = ["day", "week", "month"] as const;

type Status = (typeof STATUSES)[number];
type View = (typeof VIEWS)[number];

type Item = {
  id: string;
  day: number;
  time: string;
  status: Status;
  name: "ayse" | "mehmet" | "elif";
};

const INITIAL: Item[] = [
  { id: "a", day: 0, time: "10:00", status: "confirmed", name: "ayse" },
  { id: "b", day: 1, time: "14:00", status: "pending", name: "mehmet" },
  { id: "c", day: 2, time: "11:30", status: "completed", name: "elif" },
  { id: "d", day: 3, time: "16:00", status: "no_show", name: "ayse" },
  { id: "e", day: 4, time: "09:30", status: "cancelled", name: "mehmet" },
];

export function AppointmentsCalendarOpsSection() {
  const t = useTranslations("AppointmentsProductPage.ops");
  const [items, setItems] = useState<Item[]>(INITIAL);
  const [filter, setFilter] = useState<Status | "all">("all");
  const [view, setView] = useState<View>("week");
  const [day, setDay] = useState(0);
  const [over, setOver] = useState<number | null>(null);

  const visible = useMemo(
    () => items.filter((item) => filter === "all" || item.status === filter),
    [items, filter],
  );

  const counts = {
    today: items.filter((item) => item.day === 0 && item.status !== "cancelled").length,
    week: items.filter((item) => item.status !== "cancelled").length,
    pending: items.filter((item) => item.status === "pending").length,
    confirmed: items.filter((item) => item.status === "confirmed").length,
  };

  const move = (id: string, nextDay: number) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, day: Math.min(4, Math.max(0, nextDay)) } : item,
      ),
    );
  };

  const cycleStatus = (id: string) => {
    setItems((current) =>
      current.map((item) => {
        if (item.id !== id) return item;
        const index = STATUSES.indexOf(item.status);
        const status = STATUSES[(index + 1) % STATUSES.length] ?? item.status;
        return { ...item, status };
      }),
    );
  };

  const agenda = visible.filter((item) => (view === "day" ? item.day === day : true));
  const columns = view === "day" ? [day] : DAYS.map((_, index) => index);

  return (
    <section id="appointments-ops" className="ap-section border-t border-line" aria-labelledby="appointments-ops-title">
      <Container className="section">
        <div className="ap-stack">
          <header className="section-intro ap-copy">
            <p className="wa-section-label">
              <CalendarDaysIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="appointments-ops-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className={cn("ap-widget ap-board ap-cal", `is-${view}`)}>
            <div className="ap-kpis">
              <article>
                <strong>{counts.today}</strong>
                <span>{t("today")}</span>
              </article>
              <article>
                <strong>{counts.week}</strong>
                <span>{t("week")}</span>
              </article>
              <article>
                <strong>{counts.pending}</strong>
                <span>{t("pendingCount")}</span>
              </article>
              <article>
                <strong>{counts.confirmed}</strong>
                <span>{t("confirmedCount")}</span>
              </article>
            </div>

            <div className="ap-views" role="tablist" aria-label={t("viewsLabel")}>
              {VIEWS.map((id) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={view === id}
                  className={cn(view === id && "is-on")}
                  onClick={() => setView(id)}
                >
                  {t(`views.${id}`)}
                </button>
              ))}
            </div>

            <div className="ap-filters" role="group" aria-label={t("statusLabel")}>
              <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
                <span className="ap-badge is-cancelled">{t("all")}</span>
              </button>
              {STATUSES.map((status) => (
                <button
                  key={status}
                  type="button"
                  aria-pressed={filter === status}
                  onClick={() => setFilter(status)}
                >
                  <span className={`ap-badge is-${status}`}>{t(`status.${status}`)}</span>
                </button>
              ))}
            </div>

            {view === "day" ? (
              <div className="ap-views">
                <button type="button" onClick={() => setDay((current) => Math.max(0, current - 1))}>
                  {t("prevDay")}
                </button>
                <button type="button" className="is-on" aria-current="date">
                  {t(`days.${DAYS[day] ?? "mon"}`)}
                </button>
                <button type="button" onClick={() => setDay((current) => Math.min(4, current + 1))}>
                  {t("nextDay")}
                </button>
              </div>
            ) : null}

            {visible.length === 0 ? (
              <div className="ap-empty">
                <p>{t("empty")}</p>
                <button type="button" className="ap-replay" onClick={() => setFilter("all")}>
                  {t("showAll")}
                </button>
              </div>
            ) : (
              <>
            <div className="ap-agenda">
              {agenda.length === 0 ? (
                <p className="ap-flow__detail">{t("emptyDay")}</p>
              ) : agenda.map((item) => {
                const when = DAYS[item.day] ?? "mon";
                return (
                  <article key={item.id}>
                    <span className={`ap-badge is-${item.status}`}>{item.time}</span>
                    <span className="ap-agenda__who">
                      <strong>{t(`people.${item.name}`)}</strong>
                      <em>{t(`days.${when}`)}</em>
                    </span>
                    <button type="button" onClick={() => cycleStatus(item.id)}>
                      {t(`status.${item.status}`)}
                    </button>
                  </article>
                );
              })}
            </div>

            <div className="ap-week">
              {columns.map((index) => {
                const dayId = DAYS[index] ?? "mon";
                return (
                <div
                  key={dayId}
                  className={cn("ap-day", over === index && "is-over")}
                  onDragOver={(event) => {
                    event.preventDefault();
                    setOver(index);
                  }}
                  onDragLeave={() => setOver((current) => (current === index ? null : current))}
                  onDrop={(event) => {
                    event.preventDefault();
                    const id = event.dataTransfer.getData("text/plain");
                    if (id) move(id, index);
                    setOver(null);
                  }}
                >
                  <span>{t(`days.${dayId}`)}</span>
                  {visible
                    .filter((item) => item.day === index)
                    .map((item) => {
                      const itemDay = DAYS[item.day] ?? "mon";
                      return (
                      <button
                        key={item.id}
                        type="button"
                        draggable
                        className={`ap-block is-${item.status}`}
                        aria-label={t("moveLabel", {
                          name: t(`people.${item.name}`),
                          day: t(`days.${itemDay}`),
                        })}
                        onDragStart={(event) => {
                          event.dataTransfer.setData("text/plain", item.id);
                          event.dataTransfer.effectAllowed = "move";
                        }}
                        onClick={() => cycleStatus(item.id)}
                        onKeyDown={(event) => {
                          if (event.key === "ArrowRight") move(item.id, item.day + 1);
                          if (event.key === "ArrowLeft") move(item.id, item.day - 1);
                        }}
                      >
                        <strong>{item.time}</strong>
                        <em>{t(`people.${item.name}`)}</em>
                      </button>
                      );
                    })}
                </div>
                );
              })}
            </div>

            <div className="ap-month">
              {DAYS.map((id, index) => {
                const count = visible.filter((item) => item.day === index).length;
                return (
                  <button
                    key={id}
                    type="button"
                    className={cn(day === index && "is-on")}
                    onClick={() => {
                      setDay(index);
                      setView("day");
                    }}
                  >
                    <strong>{t(`days.${id}`)}</strong>
                    <span>{t("dayCount", { count })}</span>
                  </button>
                );
              })}
            </div>
              </>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
