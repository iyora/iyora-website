import type { Metadata } from "next";
import { fetchAllNews } from "@/lib/supabase";
import { ambilPressRelease } from "@/lib/pressRelease";
import NewsTabs from "@/components/news/NewsTabs";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Berita & Galeri",
  description: "Berita terbaru, pengumuman, siaran pers, dan galeri resmi dari IYORA.",
};

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const [{ news, announcements, pressRelease, gallery }, pressReleaseDokumen] = await Promise.all([
    fetchAllNews(locale),
    ambilPressRelease(),
  ]);

  return (
    <NewsTabs
      news={news}
      announcements={announcements}
      pressRelease={pressRelease}
      pressReleaseDokumen={pressReleaseDokumen}
      gallery={gallery}
    />
  );
}
