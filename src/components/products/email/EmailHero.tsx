"use client";

import type { MouseEvent } from "react";
import { useDemoModal } from "@/components/demo";
import PulseStripeHero, {
  type PulseStat,
} from "@/components/ui/pulse-stripe-hero";

import "./email-hero.css";

export type EmailHeroCopy = {
  eyebrow: string;
  title: string;
  description: string;
  primaryAction: { label: string };
  secondaryAction: { label: string; href: string };
  stats: PulseStat[];
};

type EmailHeroProps = {
  copy: EmailHeroCopy;
};

export function EmailHero({ copy }: EmailHeroProps) {
  const { openDemo } = useDemoModal();

  return (
    <PulseStripeHero
      className="email-pulse-hero"
      eyebrow={copy.eyebrow}
      title={copy.title}
      description={copy.description}
      cta={{
        label: copy.primaryAction.label,
        href: "#demo",
        onClick: (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
          event.preventDefault();
          openDemo("email-hero");
        },
      }}
      secondaryCta={{
        label: copy.secondaryAction.label,
        href: copy.secondaryAction.href,
      }}
      stats={copy.stats}
      logos={[]}
      statement=""
      statementLabel=""
      palette={{
        from: "var(--color-muted)",
        to: "var(--color-card)",
        glow: "var(--color-primary)",
        ink: "var(--color-foreground)",
      }}
      stripes={14}
      height="calc(100svh - var(--header-height, 3.5rem) - 1px)"
    />
  );
}
