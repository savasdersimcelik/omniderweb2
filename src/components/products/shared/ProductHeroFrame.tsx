import type { ReactNode } from "react";

import "./product-hero-frame.css";

/**
 * Static product-hero ground: flat surface, a soft top glow on small screens,
 * and dashed rings from the lg breakpoint up. No drift or orbit motion.
 */
export function ProductHeroFrame({ children }: { children: ReactNode }) {
  return (
    <div className="product-hero-frame">
      <div className="product-hero-frame__glow" aria-hidden />
      <svg className="product-hero-frame__rings" aria-hidden>
        <circle cx="50%" cy="46%" r="300" />
        <circle cx="50%" cy="46%" r="400" />
        <circle cx="50%" cy="46%" r="500" />
      </svg>
      {children}
    </div>
  );
}
