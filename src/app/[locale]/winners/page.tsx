import type { Metadata } from "next";
import WinnersHero from "@/components/winners/WinnersHero";
import WinnersExplorer from "@/components/winners/WinnersExplorer";
import {
  fetchWinnersData,
  fetchWinnerAnnouncements,
  fetchWinnerStats,
  fetchCompetitionsData,
} from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  return {
    title: isEn ? "Winners & Medalists" : "Daftar Pemenang & Medalis",
    description: isEn
      ? "Official winner and medalist announcement of IYORA Science Olympiads (NYGO, IYGO, NYEO, IYEO, NYBO, IYBO, NYPO, IYPO, NYMO, IYMO, OS2MN, WSO). Curated by SIMT Puspresnas."
      : "Pengumuman pemenang dan daftar medalis resmi olimpiade sains IYORA (NYGO, IYGO, NYEO, IYEO, NYBO, IYBO, NYPO, IYPO, NYMO, IYMO, OS2MN, WSO). Terkurasi resmi SIMT Puspresnas Kemendikbudristek RI.",
    openGraph: {
      title: isEn ? "Winners & Medalists | IYORA" : "Daftar Pemenang & Medalis | IYORA",
      description: isEn
        ? "Official list of winners and medalists from IYORA Science Olympiad competitions."
        : "Daftar resmi peraih medali emas, perak, perunggu, dan medalis olimpiade sains IYORA.",
    },
  };
}

export default async function WinnersPage() {
  const [winners, announcements, competitions] = await Promise.all([
    fetchWinnersData(),
    fetchWinnerAnnouncements(),
    fetchCompetitionsData(),
  ]);
  const stats = await fetchWinnerStats(winners);

  const eventBanners: Record<string, string> = {};
  for (const comp of competitions) {
    if (!comp.bannerUrl) continue;
    const codeKey = comp.shortName?.trim().toUpperCase();
    const slugKey = comp.slug?.trim().toUpperCase();
    if (codeKey && !eventBanners[codeKey]) eventBanners[codeKey] = comp.bannerUrl;
    if (slugKey && !eventBanners[slugKey]) eventBanners[slugKey] = comp.bannerUrl;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Dynamic Stats */}
      <WinnersHero stats={stats} />

      {/* 3-Tier Interactive Winners Explorer: Card Tahun -> Card Event -> Daftar Pemenang */}
      <WinnersExplorer
        initialWinners={winners}
        announcements={announcements}
        eventBanners={eventBanners}
      />
    </div>
  );
}
