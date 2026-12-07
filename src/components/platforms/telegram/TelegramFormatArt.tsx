import type { SVGProps } from "react";

type FormatId = "albums" | "menus" | "polls";

export function TelegramFormatArt({ id }: { id: FormatId }) {
  if (id === "albums") return <AlbumArt />;
  if (id === "menus") return <MenuArt />;
  return <PollArt />;
}

function Frame(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 320 148" fill="none" aria-hidden="true" {...props} />;
}

function AlbumArt() {
  return (
    <Frame>
      <rect x="22" y="30" width="78" height="92" rx="14" fill="white" stroke="var(--tg-card-accent)" />
      <rect x="34" y="42" width="54" height="38" rx="8" fill="color-mix(in srgb, var(--tg-card-accent) 14%, white)" />
      <rect x="34" y="90" width="36" height="6" rx="3" fill="var(--tg-card-accent)" opacity="0.7" />
      <rect x="112" y="16" width="96" height="116" rx="16" fill="white" stroke="var(--tg-card-accent)" strokeWidth="1.6" />
      <rect x="126" y="30" width="68" height="52" rx="10" fill="color-mix(in srgb, var(--tg-card-accent) 18%, white)" />
      <path d="M142 68l12-12 10 8 8-10 16 14" stroke="var(--tg-card-accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="126" y="94" width="48" height="7" rx="3.5" fill="var(--tg-card-accent)" opacity="0.8" />
      <rect x="126" y="108" width="32" height="6" rx="3" fill="var(--tg-card-accent)" opacity="0.28" />
      <rect x="220" y="30" width="78" height="92" rx="14" fill="color-mix(in srgb, var(--tg-card-accent) 10%, white)" stroke="var(--tg-card-accent)" />
      <rect x="232" y="44" width="54" height="36" rx="8" fill="white" />
      <rect x="232" y="90" width="38" height="6" rx="3" fill="var(--tg-card-accent)" opacity="0.55" />
    </Frame>
  );
}

function MenuArt() {
  return (
    <Frame>
      <rect x="24" y="16" width="188" height="68" rx="18" fill="white" stroke="var(--tg-card-accent)" />
      <rect x="42" y="34" width="112" height="8" rx="4" fill="var(--tg-card-accent)" opacity="0.85" />
      <rect x="42" y="50" width="74" height="6" rx="3" fill="var(--tg-card-accent)" opacity="0.28" />
      <rect x="24" y="102" width="84" height="28" rx="14" fill="var(--tg-card-accent)" />
      <rect x="40" y="113" width="48" height="6" rx="3" fill="white" opacity="0.92" />
      <rect x="118" y="102" width="84" height="28" rx="14" fill="color-mix(in srgb, var(--tg-card-accent) 14%, white)" stroke="var(--tg-card-accent)" />
      <rect x="212" y="102" width="84" height="28" rx="14" fill="color-mix(in srgb, var(--tg-card-accent) 14%, white)" stroke="var(--tg-card-accent)" />
    </Frame>
  );
}

function PollArt() {
  return (
    <Frame>
      <rect x="28" y="18" width="264" height="112" rx="16" fill="white" stroke="var(--tg-card-accent)" />
      <rect x="46" y="38" width="150" height="16" rx="8" fill="var(--tg-card-accent)" />
      <rect x="46" y="66" width="96" height="16" rx="8" fill="color-mix(in srgb, var(--tg-card-accent) 55%, white)" />
      <rect x="46" y="94" width="64" height="16" rx="8" fill="color-mix(in srgb, var(--tg-card-accent) 28%, white)" />
    </Frame>
  );
}
