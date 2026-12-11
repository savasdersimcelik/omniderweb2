import { getLocale } from "next-intl/server";
import { ApiReferencePage } from "@/components/resources/api-reference/ApiReferencePage";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  const locale = (await getLocale()) as Locale;

  return buildPageMetadata({
    pageKey: "apiReference",
    pathname: "/api-reference",
    locale,
    robots: { index: false, follow: true },
  });
}

export default function Page() {
  return <ApiReferencePage />;
}
