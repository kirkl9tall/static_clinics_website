import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import NotFoundPage from "@/components/page/not-found-page";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("notFound");
  return { title: t("title"), alternates: { canonical: null, languages: {} } };
}

export default function NotFound() {
  return <NotFoundPage />;
}
