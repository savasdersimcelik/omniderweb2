import { getLocale } from "next-intl/server";
import { DocsPage } from "@/components/resources/docs/DocsPage";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  const locale = (await getLocale()) as Locale;

  return buildPageMetadata({
    pageKey: "docs",
    pathname: "/docs",
    locale,
    robots: { index: false, follow: true },
  });
}

export default function Page() {
  return <DocsPage />;
}
