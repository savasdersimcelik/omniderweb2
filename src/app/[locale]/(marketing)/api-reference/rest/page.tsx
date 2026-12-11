import { getLocale } from "next-intl/server";
import { RestApiPage } from "@/components/resources/api-reference/RestApiPage";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  const locale = (await getLocale()) as Locale;

  return buildPageMetadata({
    pageKey: "restApi",
    pathname: "/api-reference/rest",
    locale,
    robots: { index: false, follow: true },
  });
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ endpoint?: string; group?: string }>;
}) {
  const { endpoint, group } = await searchParams;
  return <RestApiPage endpointId={endpoint} categoryId={group} />;
}
