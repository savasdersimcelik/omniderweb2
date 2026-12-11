import { getLocale } from "next-intl/server";
import { HelpPage } from "@/components/resources/help/HelpPage";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  const locale = (await getLocale()) as Locale;

  return buildPageMetadata({
    pageKey: "help",
    pathname: "/help",
    locale,
    robots: { index: false, follow: true },
  });
}

export default function Page() {
  return <HelpPage />;
}
