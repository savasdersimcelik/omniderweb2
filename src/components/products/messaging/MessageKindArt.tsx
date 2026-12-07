import type { SVGProps } from "react";

type KindId = "replies" | "catalog" | "location";

export function MessageKindArt({ id }: { id: KindId }) {
  if (id === "replies") return <RepliesArt />;
  if (id === "catalog") return <CatalogArt />;
  return <LocationArt />;
}

function Frame(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 320 148" fill="none" aria-hidden="true" {...props} />;
}

function RepliesArt() {
  return (
    <Frame>
      <rect x="18" y="18" width="168" height="78" rx="18" fill="white" stroke="var(--rich-accent)" />
      <rect x="36" y="36" width="92" height="8" rx="4" fill="var(--rich-accent)" opacity="0.85" />
      <rect x="36" y="52" width="68" height="6" rx="3" fill="var(--rich-accent)" opacity="0.28" />
      <rect x="36" y="66" width="48" height="6" rx="3" fill="var(--rich-accent)" opacity="0.18" />

      <path d="M92 96v14" stroke="var(--rich-accent)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M48 110h132" stroke="var(--rich-accent)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M48 110v10" stroke="var(--rich-accent)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M114 110v10" stroke="var(--rich-accent)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M180 110v10" stroke="var(--rich-accent)" strokeWidth="1.6" strokeLinecap="round" />

      <rect x="22" y="118" width="52" height="18" rx="9" fill="color-mix(in srgb, var(--rich-accent) 16%, white)" stroke="var(--rich-accent)" />
      <rect x="88" y="118" width="52" height="18" rx="9" fill="color-mix(in srgb, var(--rich-accent) 16%, white)" stroke="var(--rich-accent)" />
      <rect x="154" y="118" width="52" height="18" rx="9" fill="var(--rich-accent)" />

      <circle cx="246" cy="58" r="42" fill="color-mix(in srgb, var(--rich-accent) 12%, white)" />
      <path d="M230 58h32" stroke="var(--rich-accent)" strokeWidth="2" strokeLinecap="round" />
      <path d="M254 50l8 8-8 8" stroke="var(--rich-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Frame>
  );
}

function CatalogArt() {
  return (
    <Frame>
      <rect x="28" y="16" width="150" height="116" rx="18" fill="white" stroke="var(--rich-accent)" />
      <rect x="42" y="30" width="122" height="52" rx="12" fill="color-mix(in srgb, var(--rich-accent) 16%, white)" />
      <path d="M78 68l14-16 12 12 8-8 18 20H78z" fill="var(--rich-accent)" opacity="0.55" />
      <circle cx="92" cy="46" r="6" fill="var(--rich-accent)" opacity="0.8" />
      <rect x="42" y="92" width="78" height="7" rx="3.5" fill="var(--rich-accent)" opacity="0.8" />
      <rect x="42" y="106" width="46" height="6" rx="3" fill="var(--rich-accent)" opacity="0.28" />

      <rect x="198" y="36" width="96" height="76" rx="16" fill="color-mix(in srgb, var(--rich-accent) 10%, white)" stroke="var(--rich-accent)" />
      <rect x="214" y="52" width="48" height="7" rx="3.5" fill="var(--rich-accent)" />
      <rect x="214" y="68" width="64" height="6" rx="3" fill="var(--rich-accent)" opacity="0.28" />
      <rect x="214" y="86" width="42" height="14" rx="7" fill="var(--rich-accent)" />
    </Frame>
  );
}

function LocationArt() {
  return (
    <Frame>
      <rect x="18" y="22" width="196" height="108" rx="18" fill="white" stroke="var(--rich-accent)" />
      <path d="M18 62h196" stroke="var(--rich-accent)" strokeWidth="1.4" opacity="0.35" />
      <path d="M18 96h196" stroke="var(--rich-accent)" strokeWidth="1.4" opacity="0.35" />
      <path d="M86 22v108" stroke="var(--rich-accent)" strokeWidth="1.4" opacity="0.35" />
      <path d="M150 22v108" stroke="var(--rich-accent)" strokeWidth="1.4" opacity="0.35" />
      <path
        d="M112 92c0-16 14-22 22-34 8 12 22 18 22 34 0 14-10 22-22 22s-22-8-22-22z"
        fill="var(--rich-accent)"
      />
      <circle cx="134" cy="90" r="6" fill="white" />

      <rect x="214" y="40" width="88" height="72" rx="16" fill="color-mix(in srgb, var(--rich-accent) 12%, white)" stroke="var(--rich-accent)" />
      <rect x="228" y="54" width="40" height="28" rx="6" fill="var(--rich-accent)" opacity="0.35" />
      <rect x="228" y="90" width="58" height="6" rx="3" fill="var(--rich-accent)" opacity="0.75" />
    </Frame>
  );
}
