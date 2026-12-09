"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ctaMarkers } from "@/components/cta";
import { cn } from "@/lib/utils";
import { useDemoModal } from "./DemoModalContext";

type DemoRequestButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "id"
> & {
  /** Unique placement slug → `cta-demo-{placement}`. */
  placement: string;
  source?: string;
  children: ReactNode;
};

export function DemoRequestButton({
  placement,
  source,
  className,
  children,
  onClick,
  type = "button",
  ...props
}: DemoRequestButtonProps) {
  const { openDemo } = useDemoModal();
  const markers = ctaMarkers("demo", placement);
  const demoSource = source ?? placement;

  return (
    <button
      type={type}
      {...props}
      id={markers.id}
      data-cta={markers["data-cta"]}
      className={cn(markers.className, className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          openDemo(demoSource);
        }
      }}
    >
      {children}
    </button>
  );
}
