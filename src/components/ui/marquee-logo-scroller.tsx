"use client";

import * as React from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import "./marquee-logo-scroller.css";

export interface MarqueeLogo {
  src: string;
  alt: string;
  href?: string;
  gradient: {
    from: string;
    via: string;
    to: string;
  };
}

export interface MarqueeLogoScrollerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  headingId?: string;
  logos: MarqueeLogo[];
  speed?: "normal" | "slow" | "fast";
}

const DURATION_MAP = {
  normal: "40s",
  slow: "80s",
  fast: "20s",
} as const;

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function LogoChip({ logo, hidden }: { logo: MarqueeLogo; hidden: boolean }) {
  const className =
    "group relative flex h-14 shrink-0 items-center gap-2 rounded-full bg-secondary/70 px-3 text-sm font-medium text-ink transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
  const content = (
    <>
      <span className="relative grid size-9 shrink-0 place-items-center">
        <span
          style={
            {
              "--from": logo.gradient.from,
              "--via": logo.gradient.via,
              "--to": logo.gradient.to,
            } as React.CSSProperties
          }
          className="absolute inset-0 rounded-full bg-linear-to-br from-(--from) via-(--via) to-(--to) opacity-0 transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 motion-reduce:transition-none"
        />
        <Image
          src={logo.src}
          alt=""
          width={28}
          height={28}
          className="relative size-7 object-contain"
          unoptimized
        />
      </span>
      <span className="whitespace-nowrap">{logo.alt}</span>
    </>
  );

  if (!logo.href) {
    return <div className={className}>{content}</div>;
  }

  return (
    <Link
      href={logo.href}
      tabIndex={hidden ? -1 : undefined}
      aria-hidden={hidden || undefined}
      className={className}
    >
      {content}
    </Link>
  );
}

function usePrefersReducedMotion(): boolean {
  return React.useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/**
 * Infinitely scrolling logo marquee. Pauses on hover/focus.
 * Uses CSS @keyframes (not motion/react) so the loop stays off the main thread.
 */
const MarqueeLogoScroller = React.forwardRef<
  HTMLDivElement,
  MarqueeLogoScrollerProps
>(
  (
    { title, description, headingId, logos, speed = "normal", className, ...props },
    ref,
  ) => {
    const reduced = usePrefersReducedMotion();
    const animationDuration = DURATION_MAP[speed];
    const looping = !reduced;
    const trackLogos = looping ? [...logos, ...logos] : logos;

    return (
      <section
        ref={ref}
        aria-label={title}
        className={cn(
          "marquee-logo-scroller w-full overflow-hidden bg-background text-foreground",
          className,
        )}
        {...props}
      >
        <div className="section-intro marquee-logo-scroller__intro">
          <h2 id={headingId} className="heading-section tracking-tight">
            {title}
          </h2>
          <p className="text-body text-ink-muted">{description}</p>
        </div>

        <div
          className={cn(
            "w-full overflow-hidden pb-6 md:pb-8",
            looping &&
              "mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
          )}
        >
          <div
            className={cn(
              "flex items-center gap-4 px-4",
              looping
                ? "marquee-logo-scroller__track w-max pr-4 hover:paused focus-within:paused motion-reduce:animate-none"
                : "flex-wrap justify-center",
            )}
            style={
              looping
                ? ({
                    "--marquee-duration": animationDuration,
                  } as React.CSSProperties)
                : undefined
            }
          >
            {trackLogos.map((logo, index) => (
              <LogoChip
                key={`${logo.alt}-${index}`}
                logo={logo}
                hidden={looping && index >= logos.length}
              />
            ))}
          </div>
        </div>
      </section>
    );
  },
);

MarqueeLogoScroller.displayName = "MarqueeLogoScroller";

export { MarqueeLogoScroller };
