"use client";

import { useDemoModal } from "@/components/demo";
import FluxPay, {
  type FluxPayMessage,
  type FluxPayStat,
} from "@/components/ui/fluxpay";

import "./email-hero.css";

const EMAIL_MARKS = [
  { src: "/icons/platforms/gmail.png", label: "Gmail" },
  { src: "/icons/platforms/outlook.png", label: "Outlook" },
  { src: "/icons/platforms/email.png", label: "Email" },
] as const;

export type EmailHeroCopy = {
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
  providers: {
    title: string;
    label: string;
  };
  mailboxStat: {
    value: number;
    suffix?: string;
    label: string;
  };
  deliveryStat: {
    text: string;
    label: string;
  };
};

type EmailHeroProps = {
  copy: EmailHeroCopy;
};

function EmailProviderMarks({
  title,
  label,
}: {
  title: string;
  label: string;
}) {
  return (
    <p className="email-flux-providers">
      <span className="email-flux-providers__marks" aria-hidden="true">
        {EMAIL_MARKS.map((mark) => (
          <img key={mark.src} src={mark.src} alt="" width={28} height={28} />
        ))}
      </span>
      <span>
        <strong>{title}</strong>
        <span>{label}</span>
      </span>
    </p>
  );
}

export function EmailHero({ copy }: EmailHeroProps) {
  const { openDemo } = useDemoModal();
  const messages: FluxPayMessage[] = copy.messages;

  const stats: FluxPayStat[] = [
    {
      label: "",
      text: `${copy.providers.title} ${copy.providers.label}`,
      content: (
        <EmailProviderMarks
          title={copy.providers.title}
          label={copy.providers.label}
        />
      ),
    },
    {
      value: copy.mailboxStat.value,
      suffix: copy.mailboxStat.suffix,
      label: copy.mailboxStat.label,
    },
    {
      text: copy.deliveryStat.text,
      label: copy.deliveryStat.label,
    },
  ];

  return (
    <FluxPay
      className="email-flux-hero"
      badge={copy.badge}
      titleLines={copy.titleLines}
      titleLinesPhone={copy.titleLinesPhone}
      primaryAction={{
        label: copy.primaryAction.label,
        href: "#demo",
        onClick: (event) => {
          event.preventDefault();
          openDemo("email-hero");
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
