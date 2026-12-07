import type { SVGProps } from "react";

type FormatId = "text" | "button" | "document";

export function PersonalMessageArt({ id }: { id: FormatId }) {
  if (id === "text") return <TextArt />;
  if (id === "button") return <ButtonArt />;
  return <DocumentArt />;
}

function Frame(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 320 148" fill="none" aria-hidden="true" {...props} />;
}

function TextArt() {
  return (
    <Frame>
      <rect x="22" y="28" width="188" height="78" rx="20" fill="white" stroke="var(--wap-accent)" />
      <rect x="42" y="48" width="108" height="8" rx="4" fill="var(--wap-accent)" opacity="0.88" />
      <rect x="42" y="64" width="76" height="6" rx="3" fill="var(--wap-accent)" opacity="0.28" />
      <path
        d="M176 78.5l7 7 14-16"
        stroke="var(--wap-accent)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="40" y="90" width="58" height="30" rx="15" fill="white" stroke="var(--wap-accent)" />
      <path
        d="M62 108c0-5 4-8 7-8 2 0 4 1 5 3 1-2 3-3 5-3 3 0 7 3 7 8 0 6-7 11-12 14-5-3-12-8-12-14Z"
        fill="var(--wap-accent)"
      />
      <circle cx="258" cy="62" r="40" fill="color-mix(in srgb, var(--wap-accent) 12%, white)" />
      <path
        d="M246 70c2 6 8 10 12 10s10-4 12-10"
        stroke="var(--wap-accent)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="250" cy="54" r="2.4" fill="var(--wap-accent)" />
      <circle cx="270" cy="54" r="2.4" fill="var(--wap-accent)" />
    </Frame>
  );
}

function ButtonArt() {
  return (
    <Frame>
      <rect x="28" y="14" width="176" height="70" rx="18" fill="white" stroke="var(--wap-accent)" />
      <rect x="46" y="32" width="104" height="8" rx="4" fill="var(--wap-accent)" opacity="0.88" />
      <rect x="46" y="48" width="72" height="6" rx="3" fill="var(--wap-accent)" opacity="0.28" />
      <rect
        x="28"
        y="100"
        width="78"
        height="28"
        rx="14"
        fill="color-mix(in srgb, var(--wap-accent) 14%, white)"
        stroke="var(--wap-accent)"
      />
      <rect
        x="116"
        y="100"
        width="78"
        height="28"
        rx="14"
        fill="color-mix(in srgb, var(--wap-accent) 14%, white)"
        stroke="var(--wap-accent)"
      />
      <rect x="204" y="100" width="88" height="28" rx="14" fill="var(--wap-accent)" />
      <rect x="222" y="111" width="52" height="6" rx="3" fill="white" opacity="0.9" />
    </Frame>
  );
}

function DocumentArt() {
  return (
    <Frame>
      <rect x="168" y="28" width="122" height="96" rx="16" fill="color-mix(in srgb, var(--wap-accent) 10%, white)" />
      <rect x="34" y="16" width="132" height="116" rx="16" fill="white" stroke="var(--wap-accent)" />
      <path d="M34 40h132" stroke="var(--wap-accent)" strokeOpacity="0.35" />
      <rect x="50" y="24" width="36" height="8" rx="4" fill="var(--wap-accent)" />
      <rect x="50" y="56" width="88" height="7" rx="3.5" fill="var(--wap-accent)" opacity="0.8" />
      <rect x="50" y="72" width="70" height="6" rx="3" fill="var(--wap-accent)" opacity="0.28" />
      <rect x="50" y="86" width="78" height="6" rx="3" fill="var(--wap-accent)" opacity="0.18" />
      <rect x="50" y="100" width="48" height="6" rx="3" fill="var(--wap-accent)" opacity="0.18" />
      <rect x="188" y="52" width="84" height="52" rx="12" fill="white" stroke="var(--wap-accent)" />
      <rect x="202" y="66" width="40" height="6" rx="3" fill="var(--wap-accent)" opacity="0.75" />
      <rect x="202" y="80" width="56" height="6" rx="3" fill="var(--wap-accent)" opacity="0.25" />
    </Frame>
  );
}
