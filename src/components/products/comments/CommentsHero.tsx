"use client";

import { ctaActionMarkers } from "@/components/cta";
import { useDemoModal } from "@/components/demo";
import { ProductHeroFrame } from "@/components/products/shared/ProductHeroFrame";
import FluxPay, {
  type FluxPayMessage,
  type FluxPayStat,
} from "@/components/ui/fluxpay";

import "./comments-hero.css";

const COMMENT_MARKS = [
  { src: "/icons/platforms/instagram.png", label: "Instagram" },
  { src: "/icons/platforms/google-business.png", label: "Google Business" },
  { src: "/icons/platforms/marketplace.svg", label: "Marketplace" },
] as const;

export type CommentsHeroCopy = {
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
  sources: {
    title: string;
    label: string;
  };
  replyStat: {
    text: string;
    label: string;
  };
  speedStat: {
    text: string;
    label: string;
  };
};

type CommentsHeroProps = {
  copy: CommentsHeroCopy;
};

function CommentSourceMarks({
  title,
  label,
}: {
  title: string;
  label: string;
}) {
  return (
    <p className="comments-flux-sources">
      <span className="comments-flux-sources__marks" aria-hidden="true">
        {COMMENT_MARKS.map((mark) => (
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

export function CommentsHero({ copy }: CommentsHeroProps) {
  const { openDemo } = useDemoModal();
  const messages: FluxPayMessage[] = copy.messages;

  const stats: FluxPayStat[] = [
    {
      label: "",
      text: `${copy.sources.title} ${copy.sources.label}`,
      content: (
        <CommentSourceMarks
          title={copy.sources.title}
          label={copy.sources.label}
        />
      ),
    },
    {
      text: copy.replyStat.text,
      label: copy.replyStat.label,
    },
    {
      text: copy.speedStat.text,
      label: copy.speedStat.label,
    },
  ];

  return (
    <ProductHeroFrame>
      <FluxPay
        artwork={false}
        className="comments-flux-hero"
      badge={copy.badge}
      lead={copy.lead}
      leadPhone={copy.leadPhone}
      titleLines={copy.titleLines}
      titleLinesPhone={copy.titleLinesPhone}
      primaryAction={{
        label: copy.primaryAction.label,
        href: "#demo",
        ...ctaActionMarkers("demo", "hero-comments"),
        onClick: (event) => {
          event.preventDefault();
          openDemo("comments-hero");
        },
      }}
      secondaryAction={{
        ...copy.secondaryAction,
        ...ctaActionMarkers("register", "hero-comments"),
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
