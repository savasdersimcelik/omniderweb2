"use client";

import { ChevronLeftIcon, ChevronRightIcon, MessageCircleIcon, RouteIcon, ShoppingBagIcon, SparklesIcon, WorkflowIcon, BookOpenIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { ModelArt, type AiModelId } from "./ModelArt";

const ICONS = {
  assist: MessageCircleIcon,
  standard: ShoppingBagIcon,
  flow: WorkflowIcon,
  advanced: RouteIcon,
  expert: BookOpenIcon,
  ultra: SparklesIcon,
} as const;

export type ModelCard = {
  id: AiModelId;
  name: string;
  tag: string;
  quote: string;
  body: string;
};

type ModelCarouselProps = {
  guide: string;
  models: ModelCard[];
  previousLabel: string;
  nextLabel: string;
};

export function ModelCarousel({ guide, models, previousLabel, nextLabel }: ModelCarouselProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, scroll: 0 });
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const syncEnds = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    setAtStart(rail.scrollLeft <= 2);
    setAtEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    syncEnds();
    rail?.addEventListener("scroll", syncEnds, { passive: true });
    window.addEventListener("resize", syncEnds);
    return () => {
      rail?.removeEventListener("scroll", syncEnds);
      window.removeEventListener("resize", syncEnds);
    };
  }, [syncEnds]);

  const step = useCallback(() => {
    const rail = railRef.current;
    const card = rail?.querySelector<HTMLElement>(".automation-model");
    if (!rail || !card) return rail?.clientWidth ?? 0;
    const gap = Number.parseFloat(getComputedStyle(rail).columnGap || "0") || 0;
    return card.getBoundingClientRect().width + gap;
  }, []);

  const scrollByCard = useCallback((direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({ left: direction * step(), behavior: "smooth" });
  }, [step]);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const rail = railRef.current;
    if (!rail) return;
    drag.current = { active: true, startX: event.clientX, scroll: rail.scrollLeft };
    rail.setPointerCapture(event.pointerId);
    rail.classList.add("is-dragging");
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const rail = railRef.current;
    if (!rail || !drag.current.active) return;
    rail.scrollLeft = drag.current.scroll - (event.clientX - drag.current.startX);
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const rail = railRef.current;
    if (!rail || !drag.current.active) return;
    drag.current.active = false;
    rail.classList.remove("is-dragging");
    if (rail.hasPointerCapture(event.pointerId)) rail.releasePointerCapture(event.pointerId);
    const size = step();
    if (!size) return;
    const index = Math.round(rail.scrollLeft / size);
    rail.scrollTo({ left: index * size, behavior: "smooth" });
  }

  return (
    <div className="automation-carousel">
      <div className="automation-carousel__head">
        <h3 className="automation-guide">{guide}</h3>
        <div className="automation-carousel__nav">
        <button type="button" aria-label={previousLabel} disabled={atStart} onClick={() => scrollByCard(-1)}>
          <ChevronLeftIcon aria-hidden="true" />
        </button>
        <button type="button" aria-label={nextLabel} disabled={atEnd} onClick={() => scrollByCard(1)}>
          <ChevronRightIcon aria-hidden="true" />
        </button>
        </div>
      </div>
      <div
        ref={railRef}
        className="automation-rail"
        role="region"
        aria-roledescription="carousel"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {models.map((model) => {
          const Icon = ICONS[model.id];
          return (
            <article key={model.id} className="automation-model" data-model={model.id}>
              <div className="automation-model__field">
                <p className="automation-model__caption">
                  <Icon aria-hidden="true" />
                  {model.name}
                </p>
                <p className="automation-model__quote">{model.quote}</p>
                <div className="automation-model__art">
                  <ModelArt id={model.id} />
                </div>
              </div>
              <div className="automation-model__sheet">
                <p>{model.body}</p>
                <p className="automation-model__meta">{model.tag}</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
