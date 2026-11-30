/**
 * Cue Foundations · Flex-Grow Benefits Reveal (Omnider-adapted)
 * Hover expands a card via flex-grow and cross-fades closed → opened pane.
 * Theme tokens: --cb-* (mapped from --aa-* / brand on the host section).
 */

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  AiModelClosedWidget,
  AiModelOpenedWidget,
  type AiModelPreviewId,
} from "@/components/ui/ai-model-preview-widgets";
import "./cue-flex-grow-benefits-reveal.css";

export type FlexGrowBenefitItem = {
  num: string;
  title: string;
  desc: string;
  /** Built-in mini widget variant (preferred over images) */
  preview?: AiModelPreviewId;
  /** Optional custom closed visual */
  closedVisual?: React.ReactNode;
  /** Optional custom opened visual */
  openedVisual?: React.ReactNode;
};

export type CueFlexGrowBenefitsRevealProps = {
  eyebrow?: string;
  headline?: React.ReactNode;
  blurb?: string;
  items: FlexGrowBenefitItem[];
  /** Hide built-in header when the host section already renders one */
  hideHeader?: boolean;
  className?: string;
  /** Accessible name for the card group */
  cardsLabel?: string;
};

export const DEFAULT_FLEX_GROW_ITEMS: FlexGrowBenefitItem[] = [
  {
    num: "01.",
    title: "Assist",
    preview: "assist",
    desc: "Daily support and automatic replies with a fast, reliable default model.",
  },
  {
    num: "02.",
    title: "Standard",
    preview: "standard",
    desc: "Balanced model for sales chats, product questions, and FAQ answers.",
  },
  {
    num: "03.",
    title: "Flow",
    preview: "flow",
    desc: "Optimized for live support and multi-step chatflow instruction following.",
  },
  {
    num: "04.",
    title: "Advanced",
    preview: "advanced",
    desc: "Handles complex questions and multi-step scenarios with stronger fidelity.",
  },
];

function resolveClosedVisual(item: FlexGrowBenefitItem) {
  if (item.closedVisual) return item.closedVisual;
  if (item.preview) return <AiModelClosedWidget variant={item.preview} />;
  return null;
}

function resolveOpenedVisual(item: FlexGrowBenefitItem) {
  if (item.openedVisual) return item.openedVisual;
  if (item.preview) return <AiModelOpenedWidget variant={item.preview} />;
  return null;
}

export function CueFlexGrowBenefitsReveal({
  eyebrow = "Why Omnider",
  headline = (
    <>
      Ship premium replies,
      <br />
      not prompt scavenger hunts
    </>
  ),
  blurb = "Pick a ready Omnider AI model — hover to expand and see how each one fits your channel.",
  items = DEFAULT_FLEX_GROW_ITEMS,
  hideHeader = false,
  className,
  cardsLabel = "Model cards",
}: CueFlexGrowBenefitsRevealProps) {
  const showcase = items.slice(0, 4);

  return (
    <div className={cn("cb-section", className)}>
      {!hideHeader ? (
        <div className="cb-header">
          <div className="cb-header-left">
            <p className="cb-eyebrow">{eyebrow}</p>
            <h2 className="cb-title">{headline}</h2>
          </div>
          <p className="cb-blurb">{blurb}</p>
        </div>
      ) : null}

      <div className="cb-cards" role="list" aria-label={cardsLabel}>
        {showcase.map((item) => {
          const closed = resolveClosedVisual(item);
          const opened = resolveOpenedVisual(item);

          return (
            <article
              key={`${item.num}-${item.title}`}
              className="cb-card"
              tabIndex={0}
              role="listitem"
            >
              <div className="cb-closed">
                <div className="cb-num">{item.num}</div>
                <div className="cb-visual cb-visual--closed">{closed}</div>
                <h3 className="cb-closed-title">{item.title}</h3>
              </div>

              <div className="cb-opened">
                <div className="cb-visual cb-visual--opened">{opened}</div>
                <div className="cb-opened-body">
                  <h3 className="cb-opened-title">{item.title}</h3>
                  <p className="cb-opened-desc">{item.desc}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default CueFlexGrowBenefitsReveal;
