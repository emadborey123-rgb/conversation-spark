import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { HomeView } from "@/components/home-view";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <HomeView locale={locale} />;
}
