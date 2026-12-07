import type { SVGProps } from "react";

type FormatId = "cards" | "quick" | "actions";

export function MessengerFormatArt({ id }: { id: FormatId }) {
  if (id === "cards") return <CardsArt />;
  if (id === "quick") return <QuickArt />;
  return <ActionsArt />;
}

function Frame(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 320 148" fill="none" aria-hidden="true" {...props} />;
}

function CardsArt() {
  return (
    <Frame>
      <rect x="18" y="28" width="86" height="96" rx="14" fill="white" stroke="var(--ms-card-accent)" />
      <rect x="30" y="40" width="62" height="40" rx="8" fill="color-mix(in srgb, var(--ms-card-accent) 14%, white)" />
      <rect x="30" y="88" width="44" height="6" rx="3" fill="var(--ms-card-accent)" opacity="0.75" />
      <rect x="30" y="100" width="28" height="5" rx="2.5" fill="var(--ms-card-accent)" opacity="0.28" />
      <rect x="116" y="16" width="96" height="116" rx="16" fill="white" stroke="var(--ms-card-accent)" strokeWidth="1.6" />
      <rect x="130" y="30" width="68" height="52" rx="10" fill="color-mix(in srgb, var(--ms-card-accent) 18%, white)" />
      <path d="M146 68l12-12 10 8 8-10 16 14" stroke="var(--ms-card-accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="130" y="92" width="52" height="7" rx="3.5" fill="var(--ms-card-accent)" opacity="0.8" />
      <rect x="130" y="106" width="34" height="6" rx="3" fill="var(--ms-card-accent)" opacity="0.28" />
      <rect x="224" y="28" width="78" height="96" rx="14" fill="color-mix(in srgb, var(--ms-card-accent) 10%, white)" stroke="var(--ms-card-accent)" />
      <rect x="236" y="42" width="54" height="36" rx="8" fill="white" />
      <rect x="236" y="88" width="40" height="6" rx="3" fill="var(--ms-card-accent)" opacity="0.55" />
    </Frame>
  );
}

function QuickArt() {
  return (
    <Frame>
      <rect x="24" y="16" width="188" height="68" rx="18" fill="white" stroke="var(--ms-card-accent)" />
      <rect x="42" y="34" width="112" height="8" rx="4" fill="var(--ms-card-accent)" opacity="0.85" />
      <rect x="42" y="50" width="74" height="6" rx="3" fill="var(--ms-card-accent)" opacity="0.28" />
      <rect x="24" y="102" width="84" height="28" rx="14" fill="color-mix(in srgb, var(--ms-card-accent) 14%, white)" stroke="var(--ms-card-accent)" />
      <rect x="118" y="102" width="84" height="28" rx="14" fill="var(--ms-card-accent)" />
      <rect x="212" y="102" width="84" height="28" rx="14" fill="color-mix(in srgb, var(--ms-card-accent) 14%, white)" stroke="var(--ms-card-accent)" />
      <rect x="136" y="113" width="48" height="6" rx="3" fill="white" opacity="0.92" />
    </Frame>
  );
}

function ActionsArt() {
  return (
    <Frame>
      <rect x="28" y="14" width="196" height="36" rx="12" fill="white" stroke="var(--ms-card-accent)" />
      <circle cx="52" cy="32" r="8" fill="color-mix(in srgb, var(--ms-card-accent) 18%, white)" />
      <rect x="70" y="28" width="72" height="7" rx="3.5" fill="var(--ms-card-accent)" opacity="0.8" />
      <rect x="36" y="58" width="220" height="36" rx="12" fill="var(--ms-card-accent)" />
      <circle cx="60" cy="76" r="8" fill="white" opacity="0.9" />
      <rect x="78" y="72" width="88" height="7" rx="3.5" fill="white" opacity="0.92" />
      <rect x="52" y="102" width="180" height="36" rx="12" fill="white" stroke="var(--ms-card-accent)" />
      <circle cx="76" cy="120" r="8" fill="color-mix(in srgb, var(--ms-card-accent) 18%, white)" />
      <rect x="94" y="116" width="64" height="7" rx="3.5" fill="var(--ms-card-accent)" opacity="0.7" />
    </Frame>
  );
}
