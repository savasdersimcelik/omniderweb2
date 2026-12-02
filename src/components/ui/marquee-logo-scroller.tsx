"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import "./marquee-logo-scroller.css";

export interface MarqueeLogo {
  src: string;
  alt: string;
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
    { title, description, logos, speed = "normal", className, ...props },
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
          "marquee-logo-scroller w-full overflow-hidden rounded-2xl border border-line bg-background text-foreground",
          className,
        )}
        {...props}
      >
        <div className="flex flex-col gap-6 p-6 md:gap-8 md:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-6 border-b border-line pb-6 lg:grid-cols-[3fr_2fr] lg:gap-8 md:pb-8">
            <h2 className="heading-section text-balance whitespace-pre-line tracking-tight">
              {title}
            </h2>
            <p className="text-body self-start text-pretty text-ink-muted lg:justify-self-end">
              {description}
            </p>
          </div>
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
              <div
                key={`${logo.alt}-${index}`}
                className="group relative flex h-24 w-40 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-secondary/70"
                aria-hidden={looping && index >= logos.length ? true : undefined}
              >
                <div
                  style={
                    {
                      "--from": logo.gradient.from,
                      "--via": logo.gradient.via,
                      "--to": logo.gradient.to,
                    } as React.CSSProperties
                  }
                  className="absolute inset-0 scale-150 bg-linear-to-br from-(--from) via-(--via) to-(--to) opacity-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-hover:opacity-100 motion-reduce:transition-none"
                />
                <Image
                  src={logo.src}
                  alt={looping && index >= logos.length ? "" : logo.alt}
                  width={120}
                  height={72}
                  className="relative h-3/4 w-auto object-contain"
                  unoptimized
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  },
);

MarqueeLogoScroller.displayName = "MarqueeLogoScroller";

export { MarqueeLogoScroller };
