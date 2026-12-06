"use client";

import { useState } from "react";
import { WaypointsIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./appointments-sections.css";

const NODES = ["hours", "slots", "create", "confirm"] as const;

export function AppointmentsFlowSection() {
  const t = useTranslations("AppointmentsProductPage.flow");
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState<(typeof NODES)[number]>("hours");

  return (
    <section id="appointments-flow" className="ap-section border-t border-line" aria-labelledby="appointments-flow-title">
      <Container className="section">
        <div className="ap-stack">
          <header className="ap-copy">
            <p className="wa-section-label">
              <WaypointsIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="appointments-flow-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="ap-widget ap-board ap-flow">
            <div className="ap-flow__rail">
              {NODES.map((id, index) => {
                const muted = !open && id !== "hours";
                const state =
                  id === "hours"
                    ? open
                      ? t("inside")
                      : t("outside")
                    : id === "slots"
                      ? open
                        ? t("withSlots")
                        : t("noSlots")
                      : id === "create"
                        ? t("variable")
                        : t("confirmState");
                return (
                  <button
                    key={id}
                    type="button"
                    className={cn("ap-node", active === id && "is-on", muted && "is-muted")}
                    aria-pressed={active === id}
                    onClick={() => {
                      setActive(id);
                      if (id === "hours") setOpen((value) => !value);
                    }}
                  >
                    <small>{t("step", { index: index + 1 })}</small>
                    <strong>{t(`nodes.${id}`)}</strong>
                    <em>{state}</em>
                  </button>
                );
              })}
            </div>
            <p className="ap-flow__detail">
              {t(`details.${active}`)}
              {active === "confirm" ? (
                <>
                  {" "}
                  <code>{"{{appointment_starts_at}}"}</code>
                </>
              ) : null}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
