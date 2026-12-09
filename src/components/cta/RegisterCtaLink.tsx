import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { ctaMarkers } from "./markers";

type RegisterCtaLinkProps = Omit<ComponentProps<typeof Link>, "href" | "id"> & {
  /** Unique placement slug → `cta-register-{placement}`. */
  placement: string;
  href?: ComponentProps<typeof Link>["href"];
  children: ReactNode;
};

/**
 * Global register CTA (`/register`) with stable analytics markers.
 * Visual style comes entirely from `className` (page / section CSS).
 */
export function RegisterCtaLink({
  placement,
  href = "/register",
  className,
  children,
  ...props
}: RegisterCtaLinkProps) {
  const markers = ctaMarkers("register", placement);

  return (
    <Link
      href={href}
      {...props}
      id={markers.id}
      data-cta={markers["data-cta"]}
      className={cn(markers.className, className)}
    >
      {children}
    </Link>
  );
}
