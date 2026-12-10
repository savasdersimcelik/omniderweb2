"use client";

import { useMemo, useState } from "react";
import {
  CalendarDaysIcon,
  CalendarRangeIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  GripVerticalIcon,
  LayoutGridIcon,
  MousePointerClickIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { IconTile } from "@/components/reui/icon-tile";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import "./appointments-sections.css";
import "./appointments-calendar-ops.css";

const DAYS = ["mon", "tue", "wed", "thu", "fri"] as const;
const STATUSES = ["pending", "confirmed", "completed", "no_show", "cancelled"] as const;
const VIEWS = ["day", "week", "month"] as const;

type Status = (typeof STATUSES)[number];
type View = (typeof VIEWS)[number];
type Person = "ayse" | "mehmet" | "elif";

type Item = {
  id: string;
  day: number;
  time: string;
  status: Status;
  name: Person;
};

const INITIAL: Item[] = [
  { id: "a", day: 0, time: "10:00", status: "confirmed", name: "ayse" },
  { id: "b", day: 1, time: "14:00", status: "pending", name: "mehmet" },
  { id: "c", day: 2, time: "11:30", status: "completed", name: "elif" },
  { id: "d", day: 3, time: "16:00", status: "no_show", name: "ayse" },
  { id: "e", day: 4, time: "09:30", status: "cancelled", name: "mehmet" },
];

const POINTS = [
  { id: "drag", Icon: GripVerticalIcon, tone: "drag" },
  { id: "status", Icon: MousePointerClickIcon, tone: "status" },
  { id: "views", Icon: LayoutGridIcon, tone: "views" },
] as const;

const STATUS_BADGE: Record<Status, "warning-light" | "success-light" | "info-light" | "destructive-light" | "secondary"> = {
  pending: "warning-light",
  confirmed: "success-light",
  completed: "info-light",
  no_show: "destructive-light",
  cancelled: "secondary",
};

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
    <section
      id="appointments-ops"
      className="ap-section ap-section--ops border-t border-line"
      aria-labelledby="appointments-ops-title"
    >
      <Container className="section">
        <div className="ap-ops motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none">
          <header className="section-intro ap-ops__intro">
            <p className="wa-section-label">
              <CalendarDaysIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="appointments-ops-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <ul className="ap-ops__points">
            {POINTS.map(({ id, Icon, tone }) => (
              <li key={id} className="ap-ops__point">
                <IconTile
                  variant="soft"
                  size="default"
                  aria-hidden="true"
                  className={cn("ap-ops__tile", `is-${tone}`)}
                >
                  <Icon />
                </IconTile>
                <div className="min-w-0">
                  <h3 className="ap-ops__point-title">{t(`points.${id}.title`)}</h3>
                  <p className="ap-ops__point-body text-pretty">{t(`points.${id}.body`)}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className={cn("ap-ops__board ap-visual-frame", `is-${view}`)} aria-label={t("boardLabel")}>
            <div className="flex items-center justify-between border-b border-line/70 pb-3" aria-hidden="true">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                {t("boardTitle")}
              </span>
              <span className="w-10" />
            </div>

            <div className="ap-ops__toolbar">
              <div className="ap-ops__brand">
                <IconTile
                  variant="soft"
                  size="lg"
                  aria-hidden="true"
                  className="ap-ops__tile is-board"
                >
                  <CalendarRangeIcon />
                </IconTile>
                <div className="min-w-0">
                  <p className="ap-ops__board-title">{t("boardTitle")}</p>
                  <p className="ap-ops__board-meta">{t("boardHint")}</p>
                </div>
              </div>

              <div className="ap-ops__views" role="tablist" aria-label={t("viewsLabel")}>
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
            </div>

            <div className="ap-ops__kpis">
              {(
                [
                  ["today", counts.today],
                  ["week", counts.week],
                  ["pendingCount", counts.pending],
                  ["confirmedCount", counts.confirmed],
                ] as const
              ).map(([key, value]) => (
                <article key={key} className="ap-ops__kpi">
                  <strong>{value}</strong>
                  <span>{t(key)}</span>
                </article>
              ))}
            </div>

            <div className="ap-ops__filters" role="group" aria-label={t("statusLabel")}>
              <button
                type="button"
                className={cn(filter === "all" && "is-on")}
                aria-pressed={filter === "all"}
                onClick={() => setFilter("all")}
              >
                <Badge variant={filter === "all" ? "primary-light" : "secondary"}>{t("all")}</Badge>
              </button>
              {STATUSES.map((status) => (
                <button
                  key={status}
                  type="button"
                  className={cn(filter === status && "is-on")}
                  aria-pressed={filter === status}
                  onClick={() => setFilter(status)}
                >
                  <Badge variant={STATUS_BADGE[status]}>{t(`status.${status}`)}</Badge>
                </button>
              ))}
            </div>

            {view === "day" ? (
              <div className="ap-ops__day-nav">
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  aria-label={t("prevDay")}
                  onClick={() => setDay((current) => Math.max(0, current - 1))}
                >
                  <ChevronLeftIcon />
                </Button>
                <span className="ap-ops__day-label" aria-current="date">
                  {t(`days.${DAYS[day] ?? "mon"}`)}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  aria-label={t("nextDay")}
                  onClick={() => setDay((current) => Math.min(4, current + 1))}
                >
                  <ChevronRightIcon />
                </Button>
              </div>
            ) : null}

            {visible.length === 0 ? (
              <div className="ap-ops__empty" role="status">
                <p className="ap-ops__empty-title">{t("empty")}</p>
                <Button type="button" variant="outline" size="sm" onClick={() => setFilter("all")}>
                  {t("showAll")}
                </Button>
              </div>
            ) : (
              <>
                {view === "month" ? (
                  <div className="ap-ops__month">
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
                ) : (
                  <div className="ap-ops__week">
                    {columns.map((index) => {
                      const dayId = DAYS[index] ?? "mon";
                      const dayItems = visible.filter((item) => item.day === index);
                      return (
                        <div
                          key={dayId}
                          className={cn("ap-ops__col", over === index && "is-over")}
                          onDragOver={(event) => {
                            event.preventDefault();
                            setOver(index);
                          }}
                          onDragLeave={() =>
                            setOver((current) => (current === index ? null : current))
                          }
                          onDrop={(event) => {
                            event.preventDefault();
                            const id = event.dataTransfer.getData("text/plain");
                            if (id) move(id, index);
                            setOver(null);
                          }}
                        >
                          <div className="ap-ops__col-head">
                            <span>{t(`days.${dayId}`)}</span>
                            <em>{dayItems.length}</em>
                          </div>
                          <div className="ap-ops__col-body">
                            {dayItems.length === 0 ? (
                              <p className="ap-ops__col-empty">{t("emptyDay")}</p>
                            ) : (
                              dayItems.map((item) => {
                                const itemDay = DAYS[item.day] ?? "mon";
                                return (
                                  <button
                                    key={item.id}
                                    type="button"
                                    draggable
                                    className={cn("ap-ops__block", `is-${item.status}`)}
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
                                    <span className="ap-ops__block-time">{item.time}</span>
                                    <span className="ap-ops__block-who">
                                      {t(`people.${item.name}`)}
                                    </span>
                                    <Badge variant={STATUS_BADGE[item.status]}>
                                      {t(`status.${item.status}`)}
                                    </Badge>
                                  </button>
                                );
                              })
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {view !== "month" ? (
                  <div className="ap-ops__agenda" aria-label={t("agendaLabel")}>
                    <p className="ap-ops__agenda-title">{t("agendaTitle")}</p>
                    {agenda.length === 0 ? (
                      <p className="ap-ops__col-empty">{t("emptyDay")}</p>
                    ) : (
                      agenda.map((item) => {
                        const when = DAYS[item.day] ?? "mon";
                        return (
                          <article key={item.id} className="ap-ops__row">
                            <Badge variant={STATUS_BADGE[item.status]}>{item.time}</Badge>
                            <div className="min-w-0">
                              <strong>{t(`people.${item.name}`)}</strong>
                              <span>{t(`days.${when}`)}</span>
                            </div>
                            <button
                              type="button"
                              className="ap-ops__row-status"
                              onClick={() => cycleStatus(item.id)}
                            >
                              {t(`status.${item.status}`)}
                            </button>
                          </article>
                        );
                      })
                    )}
                  </div>
                ) : null}
              </>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
