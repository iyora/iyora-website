import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchCompetitionDetail } from "@/lib/supabase";
import EventDetailClient from "./EventDetailClient";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const isEn = locale === "en";
  const event = await fetchCompetitionDetail(slug, locale);

  if (!event) {
    return {
      title: isEn ? "Event Not Found | IYORA" : "Event Tidak Ditemukan | IYORA",
    };
  }

  return {
    title: `${event.shortName} — ${event.name}`,
    description:
      event.description?.slice(0, 160) ||
      (isEn
        ? `Official information, event timeline, and registration fees for ${event.name} (${event.shortName}) by IYORA.`
        : `Informasi resmi, timeline event, dan biaya pendaftaran ${event.name} (${event.shortName}) oleh IYORA.`),
  };
}

export default async function CompetitionDetailPage({ params }: Props) {
  const { locale: loc, slug } = await params;
  const locale = loc === "en" ? "en" : "id";
  const event = await fetchCompetitionDetail(slug, locale);

  if (!event) {
    notFound();
  }

  return <EventDetailClient event={event} locale={locale} />;
}
