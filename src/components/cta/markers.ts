/** Shared marketing CTA markers for intent analytics (class + data-cta + unique id). */

export type CtaIntent = "demo" | "register";

export const CTA_CLASS = {
  demo: "cta-modal-demo",
  register: "cta-register",
} as const satisfies Record<CtaIntent, string>;

export const CTA_DATA = {
  demo: "demo",
  register: "register",
} as const satisfies Record<CtaIntent, string>;

/** Build a unique element id: `cta-demo-hero-campaigns`, `cta-register-closing`. */
export function ctaId(intent: CtaIntent, placement: string): string {
  const slug = placement
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `cta-${intent}-${slug || "default"}`;
}

export type CtaMarkerAttrs = {
  id: string;
  className: string;
  "data-cta": string;
};

/** Attributes to spread onto a CTA element (merge className with cn()). */
export function ctaMarkers(
  intent: CtaIntent,
  placement: string,
): CtaMarkerAttrs {
  return {
    id: ctaId(intent, placement),
    className: CTA_CLASS[intent],
    "data-cta": CTA_DATA[intent],
  };
}

/** For FluxPay / PulseStripe action objects (`dataCta` camelCase). */
export function ctaActionMarkers(intent: CtaIntent, placement: string) {
  const markers = ctaMarkers(intent, placement);
  return {
    id: markers.id,
    className: markers.className,
    dataCta: markers["data-cta"],
  };
}
