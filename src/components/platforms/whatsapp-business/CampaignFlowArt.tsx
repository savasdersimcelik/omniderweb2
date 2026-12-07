import type { ReactNode, SVGProps } from "react";

type FlowId = "onetime" | "recurring" | "series";

export function CampaignFlowArt({ id }: { id: FlowId }) {
  if (id === "onetime") return <OnceFlow />;
  if (id === "recurring") return <RepeatFlow />;
  return <SeriesFlow />;
}

function Frame(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 360 156" fill="none" aria-hidden="true" {...props} />;
}

function OnceFlow() {
  return (
    <Frame>
      <rect x="14" y="22" width="104" height="112" rx="16" fill="var(--color-surface-subtle)" stroke="var(--color-line)" />
      <Row y={42} width={52} dot="var(--wa-green)" />
      <Row y={68} width={40} dot="var(--wa-teal)" />
      <Row y={94} width={46} dot="var(--wa-green)" />

      <path d="M118 50C146 50 150 78 176 78" stroke="var(--wa-teal)" strokeWidth="2" strokeLinecap="round" />
      <path d="M118 78H176" stroke="var(--wa-teal)" strokeWidth="2" strokeLinecap="round" />
      <path d="M118 106C146 106 150 78 176 78" stroke="var(--wa-teal)" strokeWidth="2" strokeLinecap="round" />
      <path d="M168 72l10 6-10 6" stroke="var(--wa-teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="186" y="40" width="112" height="76" rx="16" fill="color-mix(in srgb, var(--wa-green) 14%, white)" stroke="var(--wa-green)" />
      <rect x="202" y="56" width="72" height="8" rx="4" fill="var(--wa-deep)" />
      <rect x="202" y="72" width="56" height="6" rx="3" fill="var(--wa-teal)" opacity="0.45" />
      <rect x="202" y="86" width="40" height="6" rx="3" fill="var(--wa-teal)" opacity="0.28" />

      <circle cx="322" cy="78" r="22" fill="var(--wa-green)" />
      <path d="M312 78.5l6.5 6.5 13-15" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </Frame>
  );
}

function Row({ y, width, dot }: { y: number; width: number; dot: string }) {
  return (
    <g>
      <circle cx="36" cy={y + 5} r="6" fill={dot} />
      <rect x="50" y={y} width={width} height="10" rx="5" fill="var(--color-line)" />
    </g>
  );
}

function RepeatFlow() {
  return (
    <Frame>
      <rect x="18" y="16" width="86" height="78" rx="14" fill="var(--color-surface)" stroke="var(--color-line)" />
      <rect x="18" y="16" width="86" height="22" rx="14" fill="var(--wa-teal)" />
      <rect x="18" y="28" width="86" height="10" fill="var(--wa-teal)" />
      <circle cx="36" cy="58" r="4" fill="var(--wa-green)" />
      <circle cx="54" cy="58" r="4" fill="var(--wa-green)" />
      <circle cx="72" cy="58" r="4" fill="color-mix(in srgb, var(--wa-green) 45%, white)" />
      <circle cx="36" cy="76" r="4" fill="var(--wa-green)" />
      <circle cx="54" cy="76" r="4" fill="color-mix(in srgb, var(--wa-green) 45%, white)" />
      <circle cx="72" cy="76" r="4" fill="var(--color-line)" />

      <path d="M112 55H132" stroke="var(--wa-teal)" strokeWidth="2" strokeLinecap="round" />
      <path d="M126 49l8 6-8 6" stroke="var(--wa-teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="142" y="24" width="92" height="62" rx="14" fill="color-mix(in srgb, var(--wa-green) 14%, white)" stroke="var(--wa-green)" />
      <rect x="156" y="40" width="58" height="7" rx="3.5" fill="var(--wa-deep)" />
      <rect x="156" y="54" width="44" height="6" rx="3" fill="var(--wa-teal)" opacity="0.4" />
      <rect x="156" y="66" width="32" height="6" rx="3" fill="var(--wa-teal)" opacity="0.25" />

      <path d="M242 55H262" stroke="var(--wa-teal)" strokeWidth="2" strokeLinecap="round" />
      <path d="M256 49l8 6-8 6" stroke="var(--wa-teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      <circle cx="304" cy="55" r="28" fill="var(--color-surface)" stroke="var(--wa-teal)" strokeWidth="2" />
      <path
        d="M304 39a16 16 0 1 1-11 27"
        stroke="var(--wa-teal)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M290 62l3 8 8-3" stroke="var(--wa-teal)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

      <path
        d="M304 92c0 28-40 40-118 40S68 124 68 100"
        stroke="var(--wa-green)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M62 108l6-10 10 4" stroke="var(--wa-green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Frame>
  );
}

function SeriesFlow() {
  return (
    <Frame>
      <DateTile y={14} accent="var(--wa-green)" />
      <SeriesArrow y={30} to={112} />
      <TemplateCard x={120} y={12} width={196} accent="var(--wa-green)">
        <rect x="134" y="24" width="72" height="7" rx="3.5" fill="var(--wa-deep)" />
        <rect x="134" y="38" width="48" height="6" rx="3" fill="var(--wa-teal)" opacity="0.4" />
      </TemplateCard>

      <DateTile y={62} accent="var(--wa-teal)" />
      <SeriesArrow y={78} to={132} />
      <TemplateCard x={140} y={60} width={156} accent="var(--wa-teal)">
        <rect x="154" y="70" width="28" height="20" rx="4" fill="color-mix(in srgb, var(--wa-teal) 28%, white)" />
        <rect x="190" y="74" width="52" height="6" rx="3" fill="var(--wa-deep)" />
        <rect x="190" y="86" width="36" height="5" rx="2.5" fill="var(--wa-teal)" opacity="0.4" />
      </TemplateCard>

      <DateTile y={110} accent="var(--cf-tertiary)" />
      <SeriesArrow y={126} to={96} />
      <TemplateCard x={104} y={108} width={220} accent="var(--cf-tertiary)">
        <rect x="118" y="120" width="86" height="6" rx="3" fill="var(--wa-deep)" />
        <rect x="212" y="116" width="96" height="16" rx="8" fill="var(--color-surface)" stroke="var(--cf-tertiary)" />
        <rect x="224" y="121" width="28" height="6" rx="3" fill="var(--cf-tertiary)" />
      </TemplateCard>
    </Frame>
  );
}

function DateTile({ y, accent }: { y: number; accent: string }) {
  return (
    <g>
      <rect x="16" y={y} width="44" height="32" rx="10" fill={accent} />
      <rect x="26" y={y + 8} width="24" height="3" rx="1.5" fill="white" opacity="0.85" />
      <circle cx="30" cy={y + 20} r="2.4" fill="white" />
      <circle cx="38" cy={y + 20} r="2.4" fill="white" opacity="0.7" />
      <circle cx="46" cy={y + 20} r="2.4" fill="white" opacity="0.45" />
    </g>
  );
}

function SeriesArrow({ y, to }: { y: number; to: number }) {
  return (
    <g>
      <path d={`M68 ${y}H${to - 10}`} stroke="var(--wa-teal)" strokeWidth="2" strokeLinecap="round" />
      <path d={`M${to - 16} ${y - 5}l8 5-8 5`} stroke="var(--wa-teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function TemplateCard({
  x,
  y,
  width,
  accent,
  children,
}: {
  x: number;
  y: number;
  width: number;
  accent: string;
  children: ReactNode;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={36}
        rx={12}
        fill={`color-mix(in srgb, ${accent} 14%, white)`}
        stroke={accent}
      />
      {children}
    </g>
  );
}
