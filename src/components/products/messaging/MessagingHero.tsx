"use client";

import { useDemoModal } from "@/components/demo";
import { MetaTechProvider } from "@/components/trust";
import FluxPay, {
  type FluxPayMessage,
  type FluxPayStat,
} from "@/components/ui/fluxpay";

import "./messaging-hero.css";

export type MessagingHeroCopy = {
  badge: string;
  titleLines: string[];
  titleLinesPhone: string[];
  primaryAction: { label: string };
  secondaryAction: { label: string; href: string };
  messageTitle: string;
  messageLabel: string;
  messages: Array<{
    platform: string;
    platformLabel: string;
    sender: string;
    text: string;
    time?: string;
  }>;
  meta: {
    metaLabel: string;
    providerLabel: string;
  };
  channelStat: {
    value: number;
    suffix?: string;
    label: string;
  };
  replyStat: {
    text: string;
    label: string;
  };
};

type MessagingHeroProps = {
  copy: MessagingHeroCopy;
};

export function MessagingHero({ copy }: MessagingHeroProps) {
  const { openDemo } = useDemoModal();
  const messages: FluxPayMessage[] = copy.messages;

  const stats: FluxPayStat[] = [
    {
      label: "",
      text: `${copy.meta.metaLabel} ${copy.meta.providerLabel}`,
      content: (
        <MetaTechProvider
          className="messaging-flux-meta"
          metaLabel={copy.meta.metaLabel}
          providerLabel={copy.meta.providerLabel}
        />
      ),
    },
    {
      value: copy.channelStat.value,
      suffix: copy.channelStat.suffix,
      label: copy.channelStat.label,
    },
    {
      text: copy.replyStat.text,
      label: copy.replyStat.label,
    },
  ];

  return (
    <FluxPay
      className="messaging-flux-hero"
      badge={copy.badge}
      titleLines={copy.titleLines}
      titleLinesPhone={copy.titleLinesPhone}
      primaryAction={{
        label: copy.primaryAction.label,
        href: "#demo",
        onClick: (event) => {
          event.preventDefault();
          openDemo("messaging-hero");
        },
      }}
      secondaryAction={copy.secondaryAction}
      messages={messages}
      messageTitle={copy.messageTitle}
      messageLabel={copy.messageLabel}
      messageInterval={2}
      stats={stats}
      height="calc(100svh - var(--header-height, 3.5rem) - 1px)"
      fonts={{
        sans: "var(--font-sans, ui-sans-serif, system-ui, sans-serif)",
        serif: "var(--font-heading, ui-serif, Georgia, serif)",
        mono: "var(--font-mono, ui-monospace, monospace)",
      }}
      palette={{
        night: "#ffffff",
        ink: "#0f172a",
        restColor: "#c7d2fe",
        litColor: "#6366f1",
        paleColor: "#e0e7ff",
        rippleColor: "#4f46e5",
        rippleWhite: "#eef2ff",
        glowCore: "#eef2ff",
        glowMid: "#a5b4fc",
        glowWash: "#818cf8",
      }}
      field={{
        restOpacity: 0.75,
        paleOpacity: 0.55,
      }}
      glow={{
        strength: 0.55,
      }}
    />
  );
}
