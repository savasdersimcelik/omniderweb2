import type { SVGProps } from "react";

type CampaignArtId = "template" | "sms";

export function MessagingCampaignArt({ id }: { id: CampaignArtId }) {
  if (id === "template") return <TemplateArt />;
  return <SmsArt />;
}

function Frame(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 360 156" fill="none" aria-hidden="true" {...props} />;
}

function TemplateArt() {
  return (
    <Frame>
      <rect x="14" y="22" width="104" height="112" rx="16" fill="var(--mp-surface)" stroke="var(--mp-line)" />
      <Row y={42} width={52} />
      <Row y={68} width={40} />
      <Row y={94} width={46} />

      <path d="M118 50C146 50 150 78 176 78" stroke="var(--mp-primary)" strokeWidth="2" strokeLinecap="round" />
      <path d="M118 78H176" stroke="var(--mp-primary)" strokeWidth="2" strokeLinecap="round" />
      <path d="M118 106C146 106 150 78 176 78" stroke="var(--mp-primary)" strokeWidth="2" strokeLinecap="round" />
      <path d="M168 72l10 6-10 6" stroke="var(--mp-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="186" y="34" width="118" height="88" rx="16" fill="color-mix(in srgb, var(--mp-primary) 14%, var(--mp-surface))" stroke="var(--mp-primary)" />
      <rect x="202" y="50" width="72" height="8" rx="4" fill="var(--mp-deep)" />
      <rect x="202" y="66" width="56" height="6" rx="3" fill="var(--mp-primary)" opacity="0.4" />
      <rect x="202" y="90" width="36" height="16" rx="8" fill="var(--mp-primary)" />
      <rect x="244" y="90" width="44" height="16" rx="8" fill="var(--mp-surface)" stroke="var(--mp-primary)" />
    </Frame>
  );
}

function Row({ y, width }: { y: number; width: number }) {
  return (
    <g>
      <circle cx="36" cy={y + 5} r="6" fill="var(--mp-primary)" />
      <rect x="50" y={y} width={width} height="10" rx="5" fill="var(--mp-line)" />
    </g>
  );
}

function SmsArt() {
  return (
    <Frame>
      <rect x="16" y="28" width="78" height="28" rx="14" fill="var(--mp-surface)" stroke="var(--mp-line)" />
      <rect x="16" y="64" width="78" height="28" rx="14" fill="var(--mp-surface)" stroke="var(--mp-line)" />
      <rect x="16" y="100" width="78" height="28" rx="14" fill="var(--mp-surface)" stroke="var(--mp-line)" />
      <rect x="28" y="39" width="40" height="6" rx="3" fill="var(--mp-primary)" opacity="0.7" />
      <rect x="28" y="75" width="48" height="6" rx="3" fill="var(--mp-deep)" opacity="0.55" />
      <rect x="28" y="111" width="34" height="6" rx="3" fill="var(--mp-primary)" opacity="0.4" />

      <path d="M102 42H132" stroke="var(--mp-primary)" strokeWidth="2" strokeLinecap="round" />
      <path d="M102 78H148" stroke="var(--mp-primary)" strokeWidth="2" strokeLinecap="round" />
      <path d="M102 114H132" stroke="var(--mp-primary)" strokeWidth="2" strokeLinecap="round" />
      <path d="M140 72l10 6-10 6" stroke="var(--mp-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="168" y="36" width="128" height="84" rx="18" fill="color-mix(in srgb, var(--mp-primary) 14%, var(--mp-surface))" stroke="var(--mp-primary)" />
      <rect x="184" y="54" width="88" height="8" rx="4" fill="var(--mp-deep)" />
      <rect x="184" y="70" width="64" height="6" rx="3" fill="var(--mp-primary)" opacity="0.4" />
      <rect x="184" y="84" width="48" height="6" rx="3" fill="var(--mp-primary)" opacity="0.25" />

      <circle cx="322" cy="78" r="22" fill="var(--mp-primary)" />
      <path d="M312 78.5l6.5 6.5 13-15" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </Frame>
  );
}
