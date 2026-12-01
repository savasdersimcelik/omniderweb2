import { getLocale } from "next-intl/server";
import { CommentsProductPage } from "@/components/products/CommentsProductPage";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  const locale = (await getLocale()) as Locale;

  return buildPageMetadata({
    pageKey: "comments",
    pathname: "/comments",
    locale,
  });
}

export default function CommentsRoutePage() {
  return <CommentsProductPage />;
}
