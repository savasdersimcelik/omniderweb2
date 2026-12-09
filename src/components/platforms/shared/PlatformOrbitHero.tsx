"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { OrbitingCircles } from "@/components/ui/orbiting-circles";
import { cn } from "@/lib/utils";
import "./platform-orbit-hero.css";

export type PlatformOrbitHeroProps = {
  titleId: string;
  badge: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  trust: ReactNode;
  demo?: ReactNode;
  iconSrc?: string;
  icon?: ReactNode;
  className?: string;
};

/**
 * Shared marketing hero: badge + two-line title + short description + trust + optional inbox demo.
 * Brand colors come from page CSS vars: --an-primary, --an-secondary, --an-deep.
 */
export function PlatformOrbitHero({
  titleId,
  badge,
  titleLine1,
  titleLine2,
  description,
  trust,
  demo,
  iconSrc,
  icon,
  className,
}: PlatformOrbitHeroProps) {
  return (
    <section
      className={cn(
        "platform-orbit-hero relative isolate w-full overflow-hidden border-b border-[color-mix(in_srgb,var(--an-deep,var(--color-ink))_10%,transparent)]",
        demo && "platform-orbit-hero--with-demo",
        className,
      )}
      aria-labelledby={titleId}
    >
      <div
        className={cn(
          "platform-orbit-hero__copy relative mx-auto flex w-full max-w-6xl flex-col items-center px-4 pt-16 sm:px-6 sm:pt-20 lg:px-8 lg:pt-24",
          !demo && "pb-16 sm:pb-20 lg:pb-24",
        )}
      >
        <div
          className="pointer-events-none absolute top-0 left-1/2 size-40 -translate-x-1/2 rounded-full bg-[var(--an-primary)] opacity-70 blur-[10rem] lg:hidden"
          aria-hidden
        />

        <div className="relative flex w-full flex-col items-center justify-center">
          <div
            className="pointer-events-none absolute inset-0 hidden items-center justify-center lg:flex"
            aria-hidden
          >
            <OrbitingCircles
              speed={0.5}
              radius={300}
              stroke="stroke-[color-mix(in_srgb,var(--an-primary)_22%,transparent)]"
            />
            <OrbitingCircles
              speed={0.25}
              radius={400}
              stroke="stroke-[color-mix(in_srgb,var(--an-secondary,var(--an-primary))_18%,transparent)]"
            />
            <OrbitingCircles
              speed={0.1}
              radius={500}
              stroke="stroke-[color-mix(in_srgb,var(--an-deep,var(--color-ink))_14%,transparent)]"
            />
          </div>

          <div className="relative z-10 flex w-full flex-col items-center justify-center gap-y-4 text-center">
            <div className="group relative mx-auto grid overflow-hidden rounded-full px-2 py-1 shadow-[0_1000px_0_0_hsl(0_0%_18%)_inset] transition-colors duration-200">
              <span aria-hidden>
                <span className="spark mask-gradient absolute inset-0 h-full w-full animate-flip overflow-hidden rounded-full [mask:linear-gradient(white,_transparent_50%)] before:absolute before:aspect-square before:w-[200%] before:rotate-[-90deg] before:animate-rotate before:bg-[conic-gradient(from_0deg,transparent_0_340deg,white_360deg)] before:content-[''] before:[inset:0_auto_auto_50%] before:[translate:-50%_-15%]" />
              </span>
              <span className="backdrop absolute inset-[1px] rounded-full bg-background transition-colors duration-200 group-hover:bg-[color-mix(in_srgb,var(--an-deep,var(--color-ink))_92%,black)]" />
              <span className="z-10 flex items-center gap-2 px-1 py-0.5 text-sm font-medium text-neutral-800">
                {icon ? (
                  icon
                ) : iconSrc ? (
                  <Image
                    src={iconSrc}
                    alt=""
                    width={16}
                    height={16}
                    className="size-4 object-contain"
                    unoptimized
                  />
                ) : null}
                {badge}
              </span>
            </div>

            <h1
              id={titleId}
              className="mx-auto max-w-4xl text-center font-sans text-4xl font-bold !leading-tight tracking-[-0.035em] text-[var(--an-deep,var(--color-ink))] md:text-5xl lg:text-7xl"
            >
              <span className="block">{titleLine1}</span>
              <span className="block text-[var(--an-secondary,var(--an-primary))]">
                {titleLine2}
              </span>
            </h1>

            <p className="platform-orbit-hero__lead mx-auto mt-2 max-w-4xl text-center text-base text-muted-foreground lg:text-lg">
              {description.split("\n").filter(Boolean).map((line) => (
                <span key={line} className="platform-orbit-hero__lead-line">
                  {line}
                </span>
              ))}
            </p>

            <div className="mt-5 flex justify-center">{trust}</div>
          </div>
        </div>
      </div>

      {demo ? (
        <div className="platform-orbit-hero__demo relative z-10 mt-10 w-full">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            {demo}
          </div>
        </div>
      ) : null}
    </section>
  );
}
