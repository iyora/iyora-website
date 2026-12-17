"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { LayoutGrid, Newspaper, Megaphone, FileText, Images, Camera, Video, Calendar, ArrowRight, ImageOff, ExternalLink, X } from "lucide-react";
import clsx from "clsx";
import type { NewsArticle, GalleryItem } from "@/lib/supabase";
import type { PressReleaseDokumen } from "@/lib/pressRelease";
import PressReleaseTahunan from "./PressReleaseTahunan";

type TabKey = "all" | "news" | "announcements" | "press_release" | "gallery";

interface NewsTabsProps {
  news: NewsArticle[];
  announcements: NewsArticle[];
  pressRelease?: NewsArticle[];
  pressReleaseDokumen?: PressReleaseDokumen[];
  gallery: GalleryItem[];
}

const TAB_ICONS = {
  all: LayoutGrid,
  news: Newspaper,
  announcements: Megaphone,
  press_release: FileText,
  gallery: Images,
};

function formatDate(dateStr: string | null, locale: string = "id"): string {
  if (!dateStr) return "-";
  const date = new Date(dateStr);
  return date.toLocaleDateString(locale === "en" ? "en-US" : "id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/* ── Article Card ── */
function ArticleCard({
  article,
  badge,
}: {
  article: NewsArticle | GalleryItem;
  badge?: string;
}) {
  const locale = useLocale();
  const slug = ("slug" in article && article.slug) ? article.slug : article.id;
  const coverImage = article.cover_image || ("image_url" in article ? article.image_url : null);
  const excerpt = article.excerpt || ("description" in article ? article.description : null);
  const publishedAt = ("published_at" in article && article.published_at)
    ? article.published_at
    : article.created_at;

  const displayBadge = badge
    ? locale === "en"
      ? badge === "Berita" ? "News" : badge === "Pengumuman" ? "Announcement" : badge === "Siaran Pers" ? "Press Release" : badge === "Galeri" ? "Gallery" : badge
      : badge
    : undefined;

  return (
    <Link
      href={`/${locale}/news/${slug}`}
      className="group bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-md hover:shadow-xl hover:shadow-primary/15 transition-all duration-300 hover:-translate-y-1.5 flex flex-col h-full cursor-pointer"
    >
      {/* Frame Foto (Top Image Container) */}
      <div className="relative w-full aspect-[16/10] bg-gray-900 overflow-hidden flex-shrink-0">
        {coverImage ? (
          <>
            {/* Soft Ambient Blur Backdrop */}
            <Image
              src={coverImage}
              alt=""
              fill
              aria-hidden="true"
              className="object-cover blur-md scale-110 opacity-30"
            />
            {/* Main Foto menyesuaikan frame */}
            <Image
              src={coverImage}
              alt={article.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-purple-700 to-indigo-900 flex items-center justify-center">
            <Newspaper className="w-10 h-10 text-white/30" />
          </div>
        )}

        {/* Top Badge */}
        {displayBadge && (
          <div className="absolute top-3 left-3 z-10">
            <span className="bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-extrabold text-primary shadow-md uppercase tracking-wide">
              {displayBadge}
            </span>
          </div>
        )}
      </div>

      {/* Content Section Below Image Frame */}
      <div className="p-5 flex flex-col justify-between flex-1 bg-white">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-2 font-semibold">
            <Calendar size={13} className="text-primary" />
            <time>{formatDate(publishedAt, locale)}</time>
          </div>

          <h3 className="text-base font-extrabold text-gray-900 mb-2 line-clamp-2 leading-snug group-hover:text-primary transition-colors">
            {article.title}
          </h3>

          {excerpt && (
            <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed mb-4">
              {excerpt}
            </p>
          )}
        </div>

        <div className="flex items-center gap-1 text-xs font-bold text-primary pt-3 border-t border-gray-100 group-hover:translate-x-1 transition-transform">
          <span>{locale === "en" ? "Read More" : "Selengkapnya"}</span>
          <ArrowRight size={13} />
        </div>
      </div>
    </Link>
  );
}

/* ── Empty State ── */
function EmptyState({ tab, t }: { tab: TabKey; t: ReturnType<typeof useTranslations> }) {
  const Icon = TAB_ICONS[tab];
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-20 h-20 rounded-full bg-primary/5 flex items-center justify-center mb-6">
        <Icon className="w-9 h-9 text-primary/40" />
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">{t("empty_title")}</h3>
      <p className="text-gray-400 max-w-sm text-sm leading-relaxed">
        {t(`empty_${tab}`)}
      </p>
    </div>
  );
}

/* ── Main Tabs Component ── */
export default function NewsTabs({ news, announcements, pressRelease = [], pressReleaseDokumen = [], gallery }: NewsTabsProps) {
  const t = useTranslations("news_page");
  const locale = useLocale();
  const searchParams = useSearchParams();

  const validTabs: TabKey[] = ["all", "news", "announcements", "press_release", "gallery"];
  const tabParam = searchParams.get("tab") as TabKey | null;
  const initialTab = tabParam && validTabs.includes(tabParam) ? tabParam : "all";
  const [activeTab, setActiveTab] = useState<TabKey>(initialTab);

  const typeParam = searchParams.get("type");
  const [galleryFilter, setGalleryFilter] = useState<"all" | "photo" | "video">(
    typeParam === "photo" ? "photo" : typeParam === "video" ? "video" : "all"
  );

  // Sync tab and type when URL changes (e.g. navigating from navbar dropdown)
  useEffect(() => {
    if (tabParam && validTabs.includes(tabParam)) {
      setActiveTab(tabParam);
    }
    if (typeParam === "photo" || typeParam === "video") {
      setGalleryFilter(typeParam);
    } else if (tabParam === "gallery" && !typeParam) {
      setGalleryFilter("all");
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabParam, typeParam]);


  const isVideoItem = (item: GalleryItem) => {
    const link = (item.external_link || ("link" in item ? (item as any).link : "") || "").toLowerCase();
    const label = (item.external_link_label || ("linkLabel" in item ? (item as any).linkLabel : "") || "").toLowerCase();
    const title = (item.title || "").toLowerCase();
    const content = (item.content || "").toLowerCase();
    return (
      link.includes("youtube.com") ||
      link.includes("youtu.be") ||
      label.includes("video") ||
      label.includes("youtube") ||
      title.includes("video") ||
      title.includes("after event") ||
      content.includes("video")
    );
  };

  const filteredGallery = gallery.filter((item) => {
    if (galleryFilter === "video") return isVideoItem(item);
    if (galleryFilter === "photo") return !isVideoItem(item) || (item.photos && item.photos.length > 0);
    return true;
  });

  const totalCount = news.length + announcements.length + pressRelease.length + gallery.length;

  return (
    <>
      {/* Dynamic Hero Section (Judul & Keterangan Dinamis Mengikuti Menu Pilihan) */}
      <section className="gradient-hero pt-32 pb-20 text-white text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
          {t(`hero_${activeTab}_title`)}
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90 leading-relaxed">
          {t(`hero_${activeTab}_subtitle`)}
        </p>
      </section>

      <section className="py-12 sm:py-16 px-6 bg-gradient-to-b from-white to-gray-50/50">
        <div className="max-w-7xl mx-auto">
          {/* Tab content */}
          <div className="min-h-[300px]">
          {/* VIEW ALL (Semua) */}
          {activeTab === "all" && (
            totalCount > 0 ? (
              <div className="space-y-16">
                {/* News Section */}
                {news.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-2">
                        <Newspaper className="text-primary" size={22} />
                        <h2 className="text-2xl font-bold text-gray-900">
                          {t("tab_news")}
                        </h2>
                      </div>
                      <Link
                        href={`/${locale}/news?tab=news`}
                        onClick={() => setActiveTab("news")}
                        className="text-sm font-semibold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        {locale === "en" ? "View all news" : "Lihat semua berita"} <ArrowRight size={14} />
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {news.slice(0, 3).map((article) => (
                        <ArticleCard
                          key={article.id}
                          article={article}
                          badge="Berita"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Announcements Section */}
                {announcements.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-2">
                        <Megaphone className="text-primary" size={22} />
                        <h2 className="text-2xl font-bold text-gray-900">
                          {t("tab_announcements")}
                        </h2>
                      </div>
                      <Link
                        href={`/${locale}/news?tab=announcements`}
                        onClick={() => setActiveTab("announcements")}
                        className="text-sm font-semibold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        {locale === "en" ? "View all announcements" : "Lihat semua pengumuman"} <ArrowRight size={14} />
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {announcements.slice(0, 3).map((article) => (
                        <ArticleCard
                          key={article.id}
                          article={article}
                          badge="Pengumuman"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Press Release Section */}
                {pressRelease.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-2">
                        <FileText className="text-primary" size={22} />
                        <h2 className="text-2xl font-bold text-gray-900">
                          {t("tab_press_release")}
                        </h2>
                      </div>
                      <Link
                        href={`/${locale}/news?tab=press_release`}
                        onClick={() => setActiveTab("press_release")}
                        className="text-sm font-semibold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        {locale === "en" ? "View all press releases" : "Lihat semua siaran pers"} <ArrowRight size={14} />
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {pressRelease.slice(0, 3).map((article) => (
                        <ArticleCard
                          key={article.id}
                          article={article}
                          badge="Siaran Pers"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Gallery Section */}
                {gallery.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-2">
                        <Images className="text-primary" size={22} />
                        <h2 className="text-2xl font-bold text-gray-900">
                          {t("tab_gallery")}
                        </h2>
                      </div>
                      <Link
                        href={`/${locale}/news?tab=gallery`}
                        onClick={() => setActiveTab("gallery")}
                        className="text-sm font-semibold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        {locale === "en" ? "View all gallery items" : "Lihat semua galeri"} <ArrowRight size={14} />
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {gallery.slice(0, 3).map((item) => (
                        <ArticleCard
                          key={item.id}
                          article={item}
                          badge="Galeri"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <EmptyState tab="all" t={t} />
            )
          )}

          {/* News Tab */}
          {activeTab === "news" && (
            news.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {news.map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    badge="Berita"
                  />
                ))}
              </div>
            ) : (
              <EmptyState tab="news" t={t} />
            )
          )}

          {/* Announcements Tab */}
          {activeTab === "announcements" && (
            announcements.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {announcements.map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    badge="Pengumuman"
                  />
                ))}
              </div>
            ) : (
              <EmptyState tab="announcements" t={t} />
            )
          )}

          {/* Press Release Tab */}
          {activeTab === "press_release" && (
            pressRelease.length + pressReleaseDokumen.length > 0 ? (
              <PressReleaseTahunan
                artikel={pressRelease}
                dokumen={pressReleaseDokumen}
                kartuArtikel={(article) => (
                  <ArticleCard key={article.id} article={article} badge="Siaran Pers" />
                )}
              />
            ) : (
              <EmptyState tab="press_release" t={t} />
            )
          )}

          {/* Gallery Tab */}
          {activeTab === "gallery" && (
            <div>
              {/* Gallery Sub-filter Pills: Semua, Foto, Video */}
              <div className="flex items-center justify-center gap-2 mb-8">
                <button
                  onClick={() => setGalleryFilter("all")}
                  className={clsx(
                    "flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer",
                    galleryFilter === "all"
                      ? "bg-primary text-white shadow-sm"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  )}
                >
                  <Images size={13} />
                  <span>{locale === "en" ? "All" : "Semua"}</span>
                  <span className="text-[11px] opacity-80">({gallery.length})</span>
                </button>
                <button
                  onClick={() => setGalleryFilter("photo")}
                  className={clsx(
                    "flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer",
                    galleryFilter === "photo"
                      ? "bg-primary text-white shadow-sm"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  )}
                >
                  <Camera size={13} />
                  <span>{locale === "en" ? "Photos" : "Foto"}</span>
                  <span className="text-[11px] opacity-80">
                    ({gallery.filter((i) => !isVideoItem(i) || (i.photos && i.photos.length > 0)).length})
                  </span>
                </button>
                <button
                  onClick={() => setGalleryFilter("video")}
                  className={clsx(
                    "flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer",
                    galleryFilter === "video"
                      ? "bg-primary text-white shadow-sm"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  )}
                >
                  <Video size={13} />
                  <span>{locale === "en" ? "Videos" : "Video"}</span>
                  <span className="text-[11px] opacity-80">
                    ({gallery.filter((i) => isVideoItem(i)).length})
                  </span>
                </button>
              </div>

              {filteredGallery.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredGallery.map((item) => (
                    <ArticleCard
                      key={item.id}
                      article={item}
                      badge="Galeri"
                    />
                  ))}
                </div>
              ) : (
                <EmptyState tab="gallery" t={t} />
              )}
            </div>
          )}
        </div>

      </div>
    </section>
  </>
  );
}

