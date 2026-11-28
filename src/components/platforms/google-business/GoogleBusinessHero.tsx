import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";

export async function GoogleBusinessHero() {
  const t = await getTranslations("PlatformGoogleBusiness");

  return (
    <section
      className="gb-hero relative isolate flex min-h-[calc(70svh-var(--header-height))] w-full items-center overflow-hidden border-b"
      aria-labelledby="gb-hero-title"
    >
      <Container className="relative z-10 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:max-w-2xl lg:text-left">
          <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-[var(--gb-primary)] lg:mb-5 lg:text-[15px]">
            <Image
              src="/icons/platforms/google-business.png"
              alt=""
              width={20}
              height={20}
              className="h-5 w-5 object-contain"
              unoptimized
            />
            {t("hero.badge")}
          </p>
          <h1
            id="gb-hero-title"
            className="font-sans text-[clamp(1.85rem,6.5vw,2.35rem)] font-bold leading-[1.08] tracking-[-0.035em] text-ink lg:text-5xl lg:leading-[1.06] xl:text-6xl"
          >
            <span className="block">{t("hero.titleLine1")}</span>
            <span className="block">{t("hero.titleLine2")}</span>
          </h1>
          <p className="mt-4 max-w-xl text-pretty text-lg leading-snug text-ink-subtle lg:mt-7 lg:text-xl lg:leading-relaxed">
            {t("hero.description")}
          </p>
        </div>
      </Container>
    </section>
  );
}
