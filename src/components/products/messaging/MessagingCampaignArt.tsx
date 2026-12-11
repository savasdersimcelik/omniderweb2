import type { SVGProps } from "react";

type CampaignArtId = "once" | "recurring" | "scheduled";

export function MessagingCampaignArt({ id }: { id: CampaignArtId }) {
  if (id === "once") return <OnceArt />;
  if (id === "recurring") return <RecurringArt />;
  return <ScheduledArt />;
}

function Frame(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 320 120" fill="none" aria-hidden="true" {...props} />;
}

function OnceArt() {
  return (
    <Frame>
      <rect
        x="18"
        y="28"
        width="168"
        height="64"
        rx="16"
        fill="color-mix(in srgb, var(--campaign-accent) 12%, white)"
        stroke="var(--campaign-accent)"
      />
      <rect x="36" y="46" width="96" height="8" rx="4" fill="var(--campaign-accent)" opacity="0.85" />
      <rect x="36" y="62" width="72" height="6" rx="3" fill="var(--campaign-accent)" opacity="0.3" />
      <circle cx="246" cy="60" r="34" fill="var(--campaign-accent)" />
      <path
        d="M232 60h22M245 49l12 11-12 11"
        stroke="white"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Frame>
  );
}

function RecurringArt() {
  return (
    <Frame>
      <rect
        x="22"
        y="22"
        width="120"
        height="76"
        rx="16"
        fill="color-mix(in srgb, var(--campaign-accent) 10%, white)"
        stroke="var(--campaign-accent)"
      />
      <rect x="38" y="40" width="56" height="7" rx="3.5" fill="var(--campaign-accent)" opacity="0.75" />
      <rect x="38" y="54" width="72" height="6" rx="3" fill="var(--campaign-accent)" opacity="0.28" />
      <rect x="38" y="68" width="44" height="6" rx="3" fill="var(--campaign-accent)" opacity="0.18" />

      <path
        d="M168 42c18-10 36-8 48 4"
        stroke="var(--campaign-accent)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M206 36l10 10-12 2"
        stroke="var(--campaign-accent)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M216 78c-18 10-36 8-48-4"
        stroke="var(--campaign-accent)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M178 84l-10-10 12-2"
        stroke="var(--campaign-accent)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <rect
        x="232"
        y="34"
        width="70"
        height="52"
        rx="14"
        fill="var(--campaign-accent)"
      />
      <rect x="246" y="50" width="42" height="6" rx="3" fill="white" opacity="0.9" />
      <rect x="246" y="64" width="28" height="5" rx="2.5" fill="white" opacity="0.45" />
    </Frame>
  );
}

function ScheduledArt() {
  return (
    <Frame>
      <rect
        x="28"
        y="18"
        width="112"
        height="84"
        rx="16"
        fill="color-mix(in srgb, var(--campaign-accent) 10%, white)"
        stroke="var(--campaign-accent)"
      />
      <rect x="28" y="18" width="112" height="26" rx="16" fill="var(--campaign-accent)" />
      <rect x="28" y="32" width="112" height="12" fill="var(--campaign-accent)" />
      <circle cx="48" cy="58" r="5" fill="var(--campaign-accent)" opacity="0.35" />
      <circle cx="70" cy="58" r="5" fill="var(--campaign-accent)" opacity="0.35" />
      <circle cx="92" cy="58" r="5" fill="var(--campaign-accent)" />
      <circle cx="114" cy="58" r="5" fill="var(--campaign-accent)" opacity="0.35" />
      <circle cx="48" cy="78" r="5" fill="var(--campaign-accent)" opacity="0.2" />
      <circle cx="70" cy="78" r="5" fill="var(--campaign-accent)" opacity="0.2" />
      <circle cx="92" cy="78" r="5" fill="var(--campaign-accent)" opacity="0.2" />

      <rect
        x="168"
        y="34"
        width="128"
        height="52"
        rx="14"
        fill="color-mix(in srgb, var(--campaign-accent) 14%, white)"
        stroke="var(--campaign-accent)"
      />
      <rect x="184" y="50" width="64" height="7" rx="3.5" fill="var(--campaign-accent)" opacity="0.8" />
      <rect x="184" y="64" width="88" height="6" rx="3" fill="var(--campaign-accent)" opacity="0.28" />
    </Frame>
  );
}
