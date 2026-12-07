import type { SVGProps } from "react";

export type AiModelId = "assist" | "standard" | "flow" | "advanced" | "expert" | "ultra";

export function ModelArt({ id }: { id: AiModelId }) {
  if (id === "assist") return <AssistArt />;
  if (id === "standard") return <StandardArt />;
  if (id === "flow") return <FlowArt />;
  if (id === "advanced") return <AdvancedArt />;
  if (id === "expert") return <ExpertArt />;
  return <UltraArt />;
}

function Frame(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 320 148" fill="none" aria-hidden="true" {...props} />;
}

function AssistArt() {
  return (
    <Frame>
      <rect x="28" y="28" width="176" height="78" rx="20" fill="white" stroke="var(--model-accent)" />
      <rect x="48" y="48" width="104" height="8" rx="4" fill="var(--model-accent)" opacity="0.88" />
      <rect x="48" y="64" width="72" height="6" rx="3" fill="var(--model-accent)" opacity="0.28" />
      <circle cx="252" cy="68" r="38" fill="color-mix(in srgb, var(--model-accent) 12%, white)" />
      <path d="M236 70l10 10 22-24" stroke="var(--model-accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </Frame>
  );
}

function StandardArt() {
  return (
    <Frame>
      <rect x="24" y="34" width="128" height="84" rx="16" fill="white" stroke="var(--model-accent)" />
      <rect x="40" y="50" width="96" height="36" rx="8" fill="color-mix(in srgb, var(--model-accent) 14%, white)" />
      <rect x="40" y="96" width="64" height="6" rx="3" fill="var(--model-accent)" opacity="0.75" />
      <rect x="168" y="22" width="128" height="104" rx="16" fill="white" stroke="var(--model-accent)" />
      <rect x="184" y="38" width="96" height="48" rx="8" fill="color-mix(in srgb, var(--model-accent) 18%, white)" />
      <rect x="184" y="96" width="72" height="7" rx="3.5" fill="var(--model-accent)" opacity="0.8" />
      <rect x="184" y="110" width="48" height="6" rx="3" fill="var(--model-accent)" opacity="0.28" />
    </Frame>
  );
}

function FlowArt() {
  return (
    <Frame>
      <circle cx="52" cy="74" r="26" fill="white" stroke="var(--model-accent)" strokeWidth="2" />
      <circle cx="160" cy="74" r="26" fill="color-mix(in srgb, var(--model-accent) 16%, white)" stroke="var(--model-accent)" strokeWidth="2" />
      <circle cx="268" cy="74" r="26" fill="var(--model-accent)" />
      <path d="M78 74h56M186 74h56" stroke="var(--model-accent)" strokeWidth="2" strokeLinecap="round" />
      <path d="M126 68l8 6-8 6M234 68l8 6-8 6" stroke="var(--model-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="268" cy="74" r="6" fill="white" />
    </Frame>
  );
}

function AdvancedArt() {
  return (
    <Frame>
      <circle cx="64" cy="74" r="24" fill="white" stroke="var(--model-accent)" strokeWidth="2" />
      <path d="M88 74h36" stroke="var(--model-accent)" strokeWidth="2" strokeLinecap="round" />
      <path d="M124 74c28-36 48-36 78-36" stroke="var(--model-accent)" strokeWidth="2" strokeLinecap="round" />
      <path d="M124 74c28 36 48 36 78 36" stroke="var(--model-accent)" strokeWidth="2" strokeLinecap="round" />
      <rect x="196" y="22" width="92" height="32" rx="12" fill="white" stroke="var(--model-accent)" />
      <rect x="196" y="94" width="92" height="32" rx="12" fill="var(--model-accent)" />
      <rect x="212" y="106" width="48" height="6" rx="3" fill="white" opacity="0.9" />
    </Frame>
  );
}

function ExpertArt() {
  return (
    <Frame>
      <rect x="36" y="18" width="132" height="112" rx="16" fill="white" stroke="var(--model-accent)" />
      <path d="M36 44h132" stroke="var(--model-accent)" strokeOpacity="0.35" />
      <rect x="52" y="28" width="40" height="8" rx="4" fill="var(--model-accent)" />
      <rect x="52" y="60" width="88" height="7" rx="3.5" fill="var(--model-accent)" opacity="0.8" />
      <rect x="52" y="76" width="70" height="6" rx="3" fill="var(--model-accent)" opacity="0.28" />
      <rect x="52" y="90" width="78" height="6" rx="3" fill="var(--model-accent)" opacity="0.18" />
      <rect x="188" y="46" width="100" height="64" rx="16" fill="color-mix(in srgb, var(--model-accent) 12%, white)" stroke="var(--model-accent)" />
      <path d="M214 78l10 10 22-24" stroke="var(--model-accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </Frame>
  );
}

function UltraArt() {
  return (
    <Frame>
      <rect x="78" y="18" width="164" height="112" rx="22" fill="color-mix(in srgb, var(--model-accent) 10%, white)" />
      <rect x="58" y="30" width="164" height="96" rx="20" fill="white" stroke="var(--model-accent)" />
      <path
        d="M140 58l10 18 20 3-14 14 3 20-19-10-19 10 3-20-14-14 20-3 10-18Z"
        fill="var(--model-accent)"
      />
      <rect x="96" y="108" width="88" height="6" rx="3" fill="var(--model-accent)" opacity="0.28" />
    </Frame>
  );
}
