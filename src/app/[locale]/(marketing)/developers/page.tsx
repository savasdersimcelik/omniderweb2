import { getLocale } from "next-intl/server";
import { DevelopersPage } from "@/components/resources/developers/DevelopersPage";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  const locale = (await getLocale()) as Locale;

  return buildPageMetadata({
    pageKey: "developers",
    pathname: "/developers",
    locale,
    robots: { index: false, follow: true },
  });
}

export default function Page() {
  return <DevelopersPage />;
}
