import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { UserTrust } from "@/components/trust";
import { cn } from "@/lib/utils";

type PlatformProviderTrustProps = {
  iconSrc: string;
  title: string;
  body: string;
  className?: string;
  providerClassName?: string;
};

/** Platform-specific provider mark + user trust (no Meta Tech Provider). */
export async function PlatformProviderTrust({
  iconSrc,
  title,
  body,
  className,
  providerClassName,
}: PlatformProviderTrustProps) {
  const tTrust = await getTranslations("Trust");

  return (
    <div
      className={cn(
        "hero-trust home-hero__trust max-w-none flex-row flex-nowrap items-center justify-center gap-x-4",
        className,
      )}
    >
      <p className={cn("meta-tech-provider", providerClassName)}>
        <Image
          src={iconSrc}
          alt=""
          width={30}
          height={30}
          className="meta-tech-provider__mark object-contain"
          unoptimized
        />
        <span>
          <strong>{title}</strong>
          <span>{body}</span>
        </span>
      </p>
      <UserTrust
        rating={tTrust("rating")}
        before={tTrust("before")}
        count={tTrust("count")}
        after={tTrust("after")}
      />
    </div>
  );
}
