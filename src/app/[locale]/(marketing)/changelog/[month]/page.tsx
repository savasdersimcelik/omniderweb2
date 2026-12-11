import { getLocale } from "next-intl/server";
import { ChangelogComingSoon } from "@/components/changelog/ChangelogComingSoon";
import "@/components/changelog/changelog.css";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo/metadata";

type Params = Promise<{ month: string }>;

/** Month URLs stay reserved; archive content is gated until launch. */
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: { params: Params }) {
  await params;
  const locale = (await getLocale()) as Locale;

  return buildPageMetadata({
    pageKey: "changelog",
    pathname: "/changelog",
    locale,
  });
}

export default async function ChangelogMonthPage({
  params,
}: {
  params: Params;
}) {
  await params;

  return (
    <div className="changelog-page">
      <ChangelogComingSoon />
    </div>
  );
}
