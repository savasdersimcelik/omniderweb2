import type { SVGProps } from "react";

type DirectId = "ice" | "quick" | "card";

export function InstagramDirectArt({ id }: { id: DirectId }) {
  if (id === "ice") return <IceArt />;
  if (id === "quick") return <QuickArt />;
  return <ProductArt />;
}

function Frame(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 320 148" fill="none" aria-hidden="true" {...props} />;
}

function IceArt() {
  return (
    <Frame>
      <rect x="28" y="22" width="168" height="64" rx="18" fill="white" stroke="var(--ig-card-accent)" />
      <rect x="46" y="40" width="96" height="8" rx="4" fill="var(--ig-card-accent)" opacity="0.85" />
      <rect x="46" y="56" width="64" height="6" rx="3" fill="var(--ig-card-accent)" opacity="0.28" />
      <path d="M112 86v16" stroke="var(--ig-card-accent)" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="78" y="100" width="148" height="32" rx="16" fill="var(--ig-card-accent)" />
      <rect x="96" y="112" width="92" height="7" rx="3.5" fill="white" opacity="0.92" />
      <circle cx="258" cy="54" r="34" fill="color-mix(in srgb, var(--ig-card-accent) 12%, white)" />
      <path d="M250 46h16M258 38v16" stroke="var(--ig-card-accent)" strokeWidth="2.2" strokeLinecap="round" />
    </Frame>
  );
}

function QuickArt() {
  return (
    <Frame>
      <rect x="24" y="16" width="188" height="68" rx="18" fill="white" stroke="var(--ig-card-accent)" />
      <rect x="42" y="34" width="112" height="8" rx="4" fill="var(--ig-card-accent)" opacity="0.85" />
      <rect x="42" y="50" width="74" height="6" rx="3" fill="var(--ig-card-accent)" opacity="0.28" />
      <rect x="24" y="102" width="78" height="28" rx="14" fill="color-mix(in srgb, var(--ig-card-accent) 14%, white)" stroke="var(--ig-card-accent)" />
      <rect x="112" y="102" width="78" height="28" rx="14" fill="color-mix(in srgb, var(--ig-card-accent) 14%, white)" stroke="var(--ig-card-accent)" />
      <rect x="200" y="102" width="96" height="28" rx="14" fill="var(--ig-card-accent)" />
      <rect x="218" y="113" width="60" height="6" rx="3" fill="white" opacity="0.92" />
    </Frame>
  );
}

function ProductArt() {
  return (
    <Frame>
      <rect x="28" y="18" width="156" height="112" rx="18" fill="white" stroke="var(--ig-card-accent)" />
      <rect x="44" y="34" width="124" height="52" rx="12" fill="color-mix(in srgb, var(--ig-card-accent) 16%, white)" />
      <path d="M78 72l18-16 16 12 14-18 22 22" stroke="var(--ig-card-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="72" cy="50" r="6" fill="var(--ig-card-accent)" opacity="0.7" />
      <rect x="44" y="98" width="78" height="7" rx="3.5" fill="var(--ig-card-accent)" opacity="0.8" />
      <rect x="44" y="112" width="48" height="6" rx="3" fill="var(--ig-card-accent)" opacity="0.28" />
      <rect x="202" y="42" width="92" height="64" rx="16" fill="white" stroke="var(--ig-card-accent)" />
      <rect x="216" y="56" width="48" height="7" rx="3.5" fill="var(--ig-card-accent)" />
      <rect x="216" y="72" width="64" height="6" rx="3" fill="var(--ig-card-accent)" opacity="0.28" />
      <rect x="216" y="86" width="36" height="6" rx="3" fill="var(--ig-card-accent)" opacity="0.18" />
    </Frame>
  );
}
