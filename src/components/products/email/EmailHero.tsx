"use client";

import { ctaActionMarkers } from "@/components/cta";
import { useDemoModal } from "@/components/demo";
import { ProductHeroFrame } from "@/components/products/shared/ProductHeroFrame";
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
  lead: string;
  leadPhone?: string;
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
    <ProductHeroFrame>
      <FluxPay
        artwork={false}
        className="email-flux-hero"
      badge={copy.badge}
      lead={copy.lead}
      leadPhone={copy.leadPhone}
      titleLines={copy.titleLines}
      titleLinesPhone={copy.titleLinesPhone}
      primaryAction={{
        label: copy.primaryAction.label,
        href: "#demo",
        ...ctaActionMarkers("demo", "hero-email"),
        onClick: (event) => {
          event.preventDefault();
          openDemo("email-hero");
        },
      }}
      secondaryAction={{
        ...copy.secondaryAction,
        ...ctaActionMarkers("register", "hero-email"),
      }}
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
      }}
      />
    </ProductHeroFrame>
  );
}
