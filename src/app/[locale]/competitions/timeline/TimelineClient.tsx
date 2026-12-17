"use client";

import { useState, useMemo, useEffect, useRef, Fragment } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Clock,
  CheckCircle2,
  Sparkles,
  Search,
  ArrowRight,
  Globe,
  Award,
  Eye,
  X,
  MapPin,
  ChevronDown,
  SlidersHorizontal,
  Check,
} from "lucide-react";
import type { CompetitionData } from "@/lib/supabase";
import { getValidEventRegistrationUrl } from "@/lib/supabase";

const CATEGORY_ICONS: Record<string, string> = {
  Biology:            "🧬",
  Physics:            "⚛️",
  Chemistry:          "🧪",
  Mathematics:        "➗",
  Geography:          "🌍",
  Economics:          "📊",
  Astronomy:          "🔭",
  Environment:        "🌱",
  Madrasah:           "🕌",
  Science:            "🏆",
  "Science and Math": "🔬",
  "Science & Math":   "🔬",
  NSO:                "🔬",
  NSMO:               "🔬",
  Biologi:            "🧬",
  Fisika:             "⚛️",
  Kimia:              "🧪",
  Matematika:         "➗",
  Geografi:           "🌍",
  Ekonomi:            "📊",
  Astronomi:          "🔭",
  Lingkungan:         "🌱",
  Sains:              "🏆",
};

function getIcon(category: string | null) {
  if (!category) return "🏆";
  if (CATEGORY_ICONS[category]) return CATEGORY_ICONS[category];
  const cleanCat = category.replace(/\s+/g, " ").trim();
  return CATEGORY_ICONS[cleanCat] ?? "🏆";
}

type LevelFilterKey = "all" | "national" | "international";
type StatusFilterKey = "all" | "open" | "coming_soon" | "ongoing" | "closed";

/*
 * "Berlangsung" (2026-11-23, permintaan pengguna): pendaftaran sudah ditutup
 * tetapi olimpiadenya masih berjalan sampai tanggal awarding. Tanggal awarding
 * = tanggal terakhir agenda Awarding / Penganugerahan / Pengumuman Pemenang /
 * Closing di jadwal dasbor; bila tidak ada, tanggal selesai edisi.
 */
const POLA_AWARDING = /award|penganugerahan|pengumuman pemenang|winner announcement|closing|penutupan/i;

function tanggalAwarding(c: CompetitionData): string | null {
  const daftar = (c.timeline ?? [])
    .filter((m) => m?.tanggal && POLA_AWARDING.test(m.milestone || ""))
    .map((m) => String(m.tanggal).slice(0, 10))
    .sort();
  return daftar.length ? daftar[daftar.length - 1] : (c.eventEndAt ? String(c.eventEndAt).slice(0, 10) : null);
}

/** Tanggal hari ini di WIB, "YYYY-MM-DD". */
function hariIniWib(): string {
  return new Date(Date.now() + 7 * 3600 * 1000).toISOString().slice(0, 10);
}

function statusTampil(c: CompetitionData): StatusFilterKey {
  if (c.registrationStatus === "closed") {
    const aw = tanggalAwarding(c);
    if (aw && hariIniWib() <= aw) return "ongoing";
  }
  return c.registrationStatus as StatusFilterKey;
}

function formatTimelineDate(dateStr: string | null | undefined, locale: string): string {
  if (!dateStr) return locale === "id" ? "Segera Diumumkan" : "To Be Announced";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString(locale === "id" ? "id-ID" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatShortDate(dateStr: string | null | undefined, locale: string): string {
  if (!dateStr) return "TBA";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString(locale === "id" ? "id-ID" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getCountdownText(
  closeAt: string | null | undefined,
  nowMs: number | null,
  isId: boolean
): string | null {
  if (!closeAt || nowMs === null) return null;
  const parsed = closeAt.length <= 10 ? new Date(`${closeAt}T23:59:59+07:00`) : new Date(closeAt);
  if (isNaN(parsed.getTime())) return null;
  const diffMs = parsed.getTime() - nowMs;
  if (diffMs <= 0) return null;

  const totalSec = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  const pad = (n: number) => String(n).padStart(2, "0");

  return days > 0
    ? `${days}${isId ? "h" : "d"} ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
    : `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

function rapiJudul(s: string, akronim?: string): string {
  if (s !== s.toUpperCase()) return s;
  const tetap = new Set([
    (akronim || "").toUpperCase(),
    "IYORA",
    "IYSA",
    "CBT",
    "WIB",
    "SK",
    "TNC",
    "II",
    "III",
    "IV",
  ]);
  return s
    .toLowerCase()
    .split(" ")
    .map((w) =>
      tetap.has(w.toUpperCase())
        ? w.toUpperCase()
        : w.charAt(0).toUpperCase() + w.slice(1)
    )
    .join(" ");
}

interface Props {
  competitions: CompetitionData[];
}

export default function TimelineClient({ competitions }: Props) {
  const t = useTranslations("competitions_page");
  const locale = useLocale();
  const isId = locale === "id";

  const [activeStatus, setActiveStatus] = useState<StatusFilterKey>("open");
  const [activeLevel, setActiveLevel] = useState<LevelFilterKey>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const [previewComp, setPreviewComp] = useState<CompetitionData | null>(null);
  const [previewTab, setPreviewTab] = useState<"all" | "online" | "offline">("all");
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    setNowMs(Date.now());
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!filterOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setFilterOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFilterOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKey);
    };
  }, [filterOpen]);

  useEffect(() => {
    if (!previewComp) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewComp(null);
    };
    window.addEventListener("keydown", onKey);
    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = origOverflow;
    };
  }, [previewComp]);

  const counts = useMemo(() => {
    return {
      all: competitions.length,
      open: competitions.filter((c) => c.registrationStatus === "open").length,
      coming_soon: competitions.filter((c) => c.registrationStatus === "coming_soon").length,
      ongoing: competitions.filter((c) => statusTampil(c) === "ongoing").length,
      closed: competitions.filter((c) => statusTampil(c) === "closed").length,
    };
  }, [competitions]);

  const statusFilters: { key: StatusFilterKey; label: string; count: number }[] = [
    { key: "all", label: isId ? "Semua Olimpiade" : "All Olympiads", count: counts.all },
    { key: "open", label: isId ? "Pendaftaran Dibuka" : "Open Register", count: counts.open },
    { key: "coming_soon", label: isId ? "Segera Dibuka" : "Coming Soon", count: counts.coming_soon },
    { key: "ongoing", label: isId ? "Sedang Berlangsung" : "Ongoing", count: counts.ongoing },
    { key: "closed", label: isId ? "Selesai / Ditutup" : "Closed", count: counts.closed },
  ];

  const pilihStatusDariKartu = (status: StatusFilterKey) => {
    setActiveStatus(status);
    setFilterOpen(false);
    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const levelFilters: { key: LevelFilterKey; label: string }[] = [
    { key: "all", label: t("filter_all") },
    { key: "national", label: t("filter_national") },
    { key: "international", label: t("filter_international") },
  ];

  const sortedAndFiltered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = competitions.filter((c) => {
      const matchLevel =
        activeLevel === "all" ||
        (activeLevel === "international"
          ? c.level === "international" || c.level === "world"
          : c.level === activeLevel);
      const matchStatus = activeStatus === "all" || statusTampil(c) === activeStatus;
      const matchSearch =
        !q ||
        c.shortName.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        (c.category && c.category.toLowerCase().includes(q));

      return matchLevel && matchStatus && matchSearch;
    });

    const statusOrder: Record<string, number> = {
      open: 0,
      coming_soon: 1,
      closed: 2,
    };

    return [...filtered].sort((a, b) => {
      const sA = statusOrder[a.registrationStatus] ?? 99;
      const sB = statusOrder[b.registrationStatus] ?? 99;
      if (sA !== sB) return sA - sB;

      // For open events, sort by closing date ascending (nearest deadline first)
      if (a.registrationStatus === "open") {
        const closeA = a.registrationCloseAt ? new Date(a.registrationCloseAt).getTime() : Infinity;
        const closeB = b.registrationCloseAt ? new Date(b.registrationCloseAt).getTime() : Infinity;
        if (closeA !== closeB) return closeA - closeB;
      }

      // Ongoing: nearest awarding date first
      if (activeStatus === "ongoing") {
        const awA = tanggalAwarding(a) ?? "9999";
        const awB = tanggalAwarding(b) ?? "9999";
        if (awA !== awB) return awA < awB ? -1 : 1;
      }

      // For closed events, sort by closing date descending (most recent first)
      if (a.registrationStatus === "closed") {
        const closeA = a.registrationCloseAt ? new Date(a.registrationCloseAt).getTime() : 0;
        const closeB = b.registrationCloseAt ? new Date(b.registrationCloseAt).getTime() : 0;
        if (closeA !== closeB) return closeB - closeA;
      }

      return a.shortName.localeCompare(b.shortName);
    });
  }, [competitions, activeLevel, activeStatus, searchQuery]);

  return (
    <div className="space-y-10">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <button
          type="button"
          onClick={() => pilihStatusDariKartu("all")}
          aria-pressed={activeStatus === "all"}
          className={`bg-white rounded-2xl p-5 border shadow-sm flex items-center gap-4 text-left cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
            activeStatus === "all" ? "border-primary ring-2 ring-primary/25 shadow-md" : "border-primary/15"
          }`}
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <Calendar size={22} />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-primary">{counts.all}</div>
            <div className="text-xs text-gray-500 font-medium">
              {isId ? "Total Olimpiade" : "Total Olympiads"}
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => pilihStatusDariKartu("open")}
          aria-pressed={activeStatus === "open"}
          className={`bg-teal/5 rounded-2xl p-5 border shadow-sm flex items-center gap-4 text-left cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
            activeStatus === "open" ? "border-teal ring-2 ring-teal/30 shadow-md" : "border-teal/25"
          }`}
        >
          <div className="w-12 h-12 rounded-xl bg-teal text-white flex items-center justify-center shrink-0 shadow-sm shadow-teal/30">
            <Sparkles size={22} />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-teal-dark">{counts.open}</div>
            <div className="text-xs text-teal-dark/80 font-semibold">
              {isId ? "Pendaftaran Dibuka" : "Open Registration"}
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => pilihStatusDariKartu("coming_soon")}
          aria-pressed={activeStatus === "coming_soon"}
          className={`bg-primary/5 rounded-2xl p-5 border shadow-sm flex items-center gap-4 text-left cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
            activeStatus === "coming_soon" ? "border-primary ring-2 ring-primary/25 shadow-md" : "border-primary/20"
          }`}
        >
          <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center shrink-0 shadow-sm shadow-primary/30">
            <Clock size={22} />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-primary">{counts.coming_soon}</div>
            <div className="text-xs text-primary/80 font-semibold">
              {isId ? "Segera Dibuka" : "Coming Soon"}
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => pilihStatusDariKartu("ongoing")}
          aria-pressed={activeStatus === "ongoing"}
          className={`bg-amber-50 rounded-2xl p-5 border shadow-sm flex items-center gap-4 text-left cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
            activeStatus === "ongoing" ? "border-amber-400 ring-2 ring-amber-400/35 shadow-md" : "border-amber-200"
          }`}
        >
          <div className="w-12 h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm shadow-amber-500/30">
            <Award size={22} />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-amber-700">{counts.ongoing}</div>
            <div className="text-xs text-amber-700/80 font-semibold">
              {isId ? "Sedang Berlangsung" : "Ongoing"}
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => pilihStatusDariKartu("closed")}
          aria-pressed={activeStatus === "closed"}
          className={`bg-gray-50 rounded-2xl p-5 border shadow-sm flex items-center gap-4 text-left cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
            activeStatus === "closed" ? "border-gray-400 ring-2 ring-gray-400/30 shadow-md" : "border-gray-200/80"
          }`}
        >
          <div className="w-12 h-12 rounded-xl bg-gray-500 text-white flex items-center justify-center shrink-0">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-gray-700">{counts.closed}</div>
            <div className="text-xs text-gray-500 font-medium">
              {isId ? "Telah Selesai" : "Completed"}
            </div>
          </div>
        </button>
      </div>

      {/* Combined Dropdown Filter & Search Bar */}
      <div ref={resultsRef} className="bg-white rounded-3xl border border-primary/15 shadow-sm p-4 md:p-5 space-y-3 scroll-mt-24">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Single Combined Filter Dropdown */}
          <div ref={filterRef} className="relative sm:w-auto sm:min-w-[290px]">
            <button
              type="button"
              onClick={() => setFilterOpen((v) => !v)}
              aria-expanded={filterOpen}
              aria-haspopup="true"
              className={`w-full flex items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                filterOpen
                  ? "border-primary bg-primary/5 text-primary ring-2 ring-primary/15"
                  : "border-gray-200 bg-gray-50/70 text-gray-800 hover:border-primary/50"
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <SlidersHorizontal size={15} className="shrink-0 text-primary" />
                <span className="truncate">
                  {statusFilters.find((s) => s.key === activeStatus)?.label}
                  {" · "}
                  {levelFilters.find((l) => l.key === activeLevel)?.label}
                </span>
              </span>
              <ChevronDown
                size={16}
                className={`shrink-0 text-gray-400 transition-transform duration-200 ${filterOpen ? "rotate-180 text-primary" : ""}`}
              />
            </button>

            {filterOpen && (
              <div className="absolute left-0 top-full mt-2 z-30 w-full sm:w-80 rounded-2xl border border-gray-200 bg-white p-4 shadow-xl shadow-black/15 space-y-4">
                {/* Status Section */}
                <div>
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                    {isId ? "Status Pendaftaran" : "Registration Status"}
                  </p>
                  <div className="flex flex-col gap-1">
                    {statusFilters.map(({ key, label }) => {
                      const active = activeStatus === key;
                      const dotClass =
                        key === "open"
                          ? "bg-teal animate-pulse"
                          : key === "coming_soon"
                            ? "bg-primary"
                            : key === "ongoing"
                              ? "bg-amber-500"
                              : "bg-gray-400";
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => {
                            setActiveStatus(key);
                            setFilterOpen(false);
                          }}
                          className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? "bg-primary/10 text-primary"
                              : "text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span className={`h-2 w-2 rounded-full ${dotClass}`} />
                            <span>{label}</span>
                          </span>
                          {active && <Check size={13} />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Level Section */}
                <div className="pt-3 border-t border-gray-100">
                  <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                    <Globe size={11} className="text-teal" />
                    {isId ? "Tingkat" : "Level"}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {levelFilters.map(({ key, label }) => {
                      const active = activeLevel === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => {
                            setActiveLevel(key);
                            setFilterOpen(false);
                          }}
                          className={`rounded-full px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                            active
                              ? "bg-primary text-white shadow-xs"
                              : "bg-gray-100 text-gray-700 hover:bg-primary/10 hover:text-primary"
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {(activeStatus !== "open" || activeLevel !== "all") && (
                  <div className="pt-2 border-t border-gray-100 flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveStatus("open");
                        setActiveLevel("all");
                        setFilterOpen(false);
                      }}
                      className="text-[11px] font-bold text-primary hover:underline cursor-pointer"
                    >
                      {isId ? "Reset Filter" : "Reset Filters"}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Search Input */}
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isId ? "Cari nama olimpiade atau bidang..." : "Search olympiad or subject..."}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-gray-800 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100">
          <span className="text-xs text-gray-500">
            {isId
              ? `Menampilkan ${sortedAndFiltered.length} event`
              : `Showing ${sortedAndFiltered.length} ${sortedAndFiltered.length === 1 ? "event" : "events"}`}
          </span>

          <Link
            href={`/${locale}/competitions`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-dark hover:underline"
          >
            <span>{isId ? "Lihat Tampilan Kartu Kompetisi" : "View Competition Cards Grid"}</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>

      {/* Empty State */}
      {sortedAndFiltered.length === 0 ? (
        <div className="text-center py-20 text-gray-400 bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
          <div className="text-5xl mb-4">📅</div>
          <p className="font-semibold text-gray-600 mb-2">{t("no_results")}</p>
          <button
            onClick={() => {
              setActiveLevel("all");
              setActiveStatus("open");
              setSearchQuery("");
            }}
            className="text-xs font-bold text-primary hover:underline cursor-pointer"
          >
            {isId ? "Reset Filter" : "Reset Filters"}
          </button>
        </div>
      ) : (
        /* Event Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedAndFiltered.map((comp) => {
            const isOpen = comp.registrationStatus === "open";
            const isComing = comp.registrationStatus === "coming_soon";
            const isOngoing = statusTampil(comp) === "ongoing";
            const awarding = isOngoing ? tanggalAwarding(comp) : null;
            const regUrl = getValidEventRegistrationUrl(comp.slug, comp.registrationUrl, comp.websiteUrl);
            const countdownText = isOpen ? getCountdownText(comp.registrationCloseAt, nowMs, isId) : null;
            const hasDates = Boolean(comp.registrationOpenAt || comp.registrationCloseAt);
            const detailHref = `/${locale}/competitions/${comp.slug}`;
            const hasEventBg = Boolean(comp.bannerUrl || isOpen || isComing || isOngoing);

            return (
              <article
                key={comp.slug}
                className={`group relative rounded-3xl overflow-hidden p-5 sm:p-6 transition-all duration-300 border flex flex-col justify-between hover:-translate-y-1 ${
                  hasEventBg
                    ? isOpen
                      ? "bg-gradient-to-br from-[#1b0d30] via-[#10192b] to-[#0a2026] text-white shadow-xl shadow-purple-950/30 border-purple-400/25 hover:border-teal-400/60"
                      : isComing
                        ? "bg-gradient-to-br from-[#66449b] via-[#523380] to-[#3f2366] text-white shadow-xl shadow-purple-950/20 border-purple-300/30 hover:border-white/50"
                        : isOngoing
                          ? "bg-gradient-to-br from-[#2b1a0c] via-[#1c1326] to-[#13192b] text-white shadow-xl shadow-amber-950/20 border-amber-400/30 hover:border-amber-300/60"
                          : "bg-gradient-to-br from-[#161326] via-[#121829] to-[#0e1522] text-white shadow-lg border-white/15 hover:border-white/30"
                    : "bg-white text-gray-900 border-gray-200/80 shadow-xs hover:border-gray-300"
                }`}
              >
                {/* Event Banner Background Image */}
                {comp.bannerUrl && (
                  <>
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 pointer-events-none"
                      style={{ backgroundImage: `url(${comp.bannerUrl})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0518]/92 via-[#0d1222]/75 to-[#08151f]/55 pointer-events-none" />
                  </>
                )}

                {/* Event Hero Ambient Lighting */}
                {hasEventBg && (
                  <>
                    <div className="absolute -top-12 -left-12 w-40 h-40 rounded-full bg-[#66449b]/35 blur-2xl pointer-events-none" />
                    <div className="absolute -bottom-12 -right-12 w-40 h-40 rounded-full bg-[#39bcbe]/25 blur-2xl pointer-events-none" />
                    {!comp.bannerUrl && (
                      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0d_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-45" />
                    )}
                  </>
                )}

                <div className="relative z-10">
                  {/* Top Row: Status Pill & Countdown / Awarding */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full backdrop-blur-xs ${
                        hasEventBg
                          ? isOpen
                            ? "bg-emerald-400/20 text-emerald-100 border border-emerald-300/40"
                            : isComing
                              ? "bg-amber-400/20 text-amber-100 border border-amber-300/40"
                              : isOngoing
                                ? "bg-amber-400/25 text-amber-100 border border-amber-300/45"
                                : "bg-white/15 text-white/85 border border-white/25"
                          : "bg-gray-100 text-gray-500 border border-gray-200"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isOpen
                            ? "bg-emerald-300 animate-pulse"
                            : isComing
                              ? "bg-amber-300"
                              : isOngoing
                                ? "bg-amber-300 animate-pulse"
                                : "bg-gray-400"
                        }`}
                      />
                      {isOpen
                        ? isId ? "Pendaftaran Dibuka" : "Registration Open"
                        : isComing
                          ? isId ? "Segera Dibuka" : "Coming Soon"
                          : isOngoing
                            ? isId ? "Sedang Berlangsung" : "Ongoing"
                            : isId ? "Pendaftaran Ditutup" : "Closed"}
                    </span>

                    {countdownText && (
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-bold tabular-nums px-2.5 py-1 rounded-full border backdrop-blur-xs ${
                          hasEventBg
                            ? "bg-amber-400/20 text-amber-200 border-amber-300/40"
                            : "bg-accent/15 text-accent-dark border-accent/30"
                        }`}
                      >
                        <span>⏳</span>
                        <span>{countdownText}</span>
                      </span>
                    )}

                    {awarding && (
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full border backdrop-blur-xs ${
                          hasEventBg
                            ? "bg-amber-400/20 text-amber-200 border-amber-300/40"
                            : "bg-amber-50 text-amber-700 border-amber-200"
                        }`}
                      >
                        <Award size={12} />
                        {formatShortDate(awarding, locale)}
                      </span>
                    )}
                  </div>

                  {/* Logo & Event Title (Stretched Link makes entire card clickable) */}
                  <div className="flex items-start gap-3.5 mb-4">
                    {comp.logoUrl ? (
                      <div
                        className={`h-14 w-14 flex-shrink-0 flex items-center justify-center rounded-2xl p-1.5 ${
                          hasEventBg
                            ? "bg-white/95 shadow-md shadow-black/25"
                            : "bg-gradient-to-br from-primary/5 to-teal/10 border border-primary/10"
                        }`}
                      >
                        <img
                          src={comp.logoUrl}
                          alt={comp.shortName}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    ) : (
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 ${
                          hasEventBg
                            ? "bg-white/15 border border-white/25 backdrop-blur-xs"
                            : "bg-gradient-to-br from-primary/10 to-teal/10 border border-primary/15"
                        }`}
                      >
                        {getIcon(comp.category)}
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5 mb-1">
                        <h3
                          className={`text-lg font-extrabold transition-colors ${
                            hasEventBg
                              ? "text-white group-hover:text-teal-200"
                              : "text-primary group-hover:text-teal"
                          }`}
                        >
                          <Link
                            href={detailHref}
                            className="after:absolute after:inset-0 focus:outline-none"
                          >
                            {comp.shortName}
                          </Link>
                        </h3>

                        <span
                          className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                            hasEventBg
                              ? "bg-white/18 text-white border border-white/30 backdrop-blur-xs"
                              : comp.level === "international" || comp.level === "world"
                                ? "bg-primary/10 text-primary border border-primary/25"
                                : "bg-teal/10 text-teal-dark border border-teal/30"
                          }`}
                        >
                          {t(`filter_${comp.level}` as Parameters<typeof t>[0])}
                        </span>
                      </div>

                      <p
                        className={`text-sm font-medium line-clamp-2 leading-snug ${
                          hasEventBg ? "text-white/85" : "text-gray-600"
                        }`}
                      >
                        {comp.name}
                      </p>
                    </div>
                  </div>

                  {/* Registration Period Box */}
                  <div
                    className={`grid grid-cols-2 gap-3 p-3.5 rounded-2xl text-xs ${
                      hasEventBg
                        ? "bg-white/12 border border-white/20 backdrop-blur-md"
                        : "bg-gray-50 border border-gray-100"
                    }`}
                  >
                    <div>
                      <div className={`font-semibold mb-0.5 text-[11px] ${hasEventBg ? "text-white/70" : "text-gray-500"}`}>
                        {isId ? "Dibuka" : "Opens"}
                      </div>
                      <div className={`font-bold ${hasEventBg ? "text-white" : "text-gray-900"}`}>
                        {isComing || !hasDates
                          ? isId ? "Segera" : "TBA"
                          : formatShortDate(comp.registrationOpenAt, locale)}
                      </div>
                    </div>

                    <div>
                      <div className={`font-semibold mb-0.5 text-[11px] ${hasEventBg ? "text-white/70" : "text-gray-500"}`}>
                        {isId ? "Ditutup" : "Closes"}
                      </div>
                      <div className={`font-bold ${hasEventBg ? "text-teal-200" : isOpen ? "text-primary" : "text-gray-900"}`}>
                        {isComing || !hasDates
                          ? isId ? "Segera" : "TBA"
                          : formatShortDate(comp.registrationCloseAt, locale)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div
                  className={`relative z-10 mt-5 pt-4 border-t flex items-center justify-between gap-2 ${
                    hasEventBg ? "border-white/15" : "border-gray-100"
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold group-hover:translate-x-0.5 transition-transform ${
                      hasEventBg ? "text-teal-200" : "text-primary"
                    }`}
                  >
                    <span>{isId ? "Lihat Detail, Timeline & Biaya" : "View Info, Timeline & Fee"}</span>
                    <ArrowRight size={13} />
                  </span>

                  {isOpen && (
                    <a
                      href={regUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`relative z-20 inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 shadow-md ${
                        hasEventBg
                          ? "bg-white text-[#1a0f30] hover:bg-white/95 hover:text-[#66449b]"
                          : "gradient-hero text-white hover:opacity-95 shadow-primary/20"
                      }`}
                    >
                      {isId ? "Daftar" : "Register"}
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Full Timeline Preview Modal */}
      <AnimatePresence>
        {previewComp && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewComp(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs cursor-pointer"
            />

            {/* Modal Dialog Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 26, stiffness: 320 }}
              className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl border border-gray-100"
            >
              {/* Header */}
              <div className="relative shrink-0 text-white p-6 gradient-hero">
                <button
                  onClick={() => setPreviewComp(null)}
                  className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition hover:bg-white/35 cursor-pointer"
                  aria-label={isId ? "Tutup" : "Close"}
                >
                  <X size={18} />
                </button>

                <div className="flex items-center gap-4 pr-10">
                  {previewComp.logoUrl ? (
                    <div className="h-16 w-16 shrink-0 rounded-2xl bg-white p-2 shadow-md flex items-center justify-center">
                      <img
                        src={previewComp.logoUrl}
                        alt={previewComp.shortName}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="h-16 w-16 shrink-0 rounded-2xl bg-white/20 backdrop-blur-sm text-3xl flex items-center justify-center shadow-md">
                      {getIcon(previewComp.category)}
                    </div>
                  )}

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-white/20 text-white backdrop-blur-xs uppercase tracking-wider">
                        {previewComp.level === "international" || previewComp.level === "world"
                          ? (isId ? "Internasional" : "International")
                          : (isId ? "Nasional" : "National")}
                      </span>
                      {previewComp.category && (
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-black/20 text-white/90">
                          {previewComp.category}
                        </span>
                      )}
                    </div>
                    <h2 className="text-2xl font-black leading-tight tracking-tight">
                      {previewComp.shortName}
                    </h2>
                    <p className="text-xs text-white/85 line-clamp-1 mt-0.5 font-medium">
                      {previewComp.name}
                    </p>
                  </div>
                </div>

                {/* Quick Date summary banner */}
                <div className="mt-4 pt-3 border-t border-white/20 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-white/90">
                    <Calendar size={13} className="text-white" />
                    {isId ? "Pendaftaran:" : "Registration:"}{" "}
                    <strong className="text-white">
                      {previewComp.registrationOpenAt && previewComp.registrationCloseAt
                        ? `${formatShortDate(previewComp.registrationOpenAt, locale)} – ${formatShortDate(previewComp.registrationCloseAt, locale)}`
                        : isId
                          ? "Segera Diumumkan"
                          : "To Be Announced"}
                    </strong>
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
                      previewComp.registrationStatus === "open"
                        ? "bg-teal text-white shadow-xs"
                        : previewComp.registrationStatus === "coming_soon"
                          ? "bg-amber-400 text-gray-900"
                          : "bg-white/20 text-white"
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    {previewComp.registrationStatus === "open"
                      ? isId
                        ? "Pendaftaran Dibuka"
                        : "Registration Open"
                      : previewComp.registrationStatus === "coming_soon"
                        ? isId
                          ? "Segera Dibuka"
                          : "Coming Soon"
                        : isId
                          ? "Pendaftaran Ditutup"
                          : "Closed"}
                  </span>
                </div>
              </div>

              {/* Tab Filters for Modal: Semua, Online, Offline */}
              {(() => {
                const rawMilestones = previewComp.timeline || [];

                // Sort: Online first (1), Offline second (2), Other third (3).
                // Within each category, sort chronologically by date and start time.
                const getJalurRank = (jalur?: string) => {
                  const j = (jalur || "").toLowerCase().trim();
                  if (j === "online") return 1;
                  if (j === "offline") return 2;
                  return 3;
                };

                const sortMilestones = (
                  a: typeof rawMilestones[number],
                  b: typeof rawMilestones[number]
                ) => {
                  const rankDiff = getJalurRank(a.jalur) - getJalurRank(b.jalur);
                  if (rankDiff !== 0) return rankDiff;
                  return (
                    (a.tanggal || "").localeCompare(b.tanggal || "") ||
                    (a.jam_mulai || "").localeCompare(b.jam_mulai || "")
                  );
                };

                const sortedAll = [...rawMilestones].sort(sortMilestones);
                const onlineCount = sortedAll.filter(
                  (m) => (m.jalur || "").toLowerCase() === "online"
                ).length;
                const offlineCount = sortedAll.filter(
                  (m) => (m.jalur || "").toLowerCase() === "offline"
                ).length;

                const displayItems = sortedAll.filter((m) => {
                  if (previewTab === "all") return true;
                  return (m.jalur || "").toLowerCase() === previewTab;
                });

                return (
                  <>
                    {/* Tab Selector */}
                    <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/80 px-6 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => setPreviewTab("all")}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            previewTab === "all"
                              ? "bg-white text-primary shadow-xs ring-1 ring-primary/20"
                              : "text-gray-600 hover:text-primary"
                          }`}
                        >
                          {isId ? "Semua Jadwal" : "All Milestones"} ({sortedAll.length})
                        </button>

                        {onlineCount > 0 && (
                          <button
                            onClick={() => setPreviewTab("online")}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                              previewTab === "online"
                                ? "bg-teal text-white shadow-xs"
                                : "text-teal-dark hover:bg-teal/10"
                            }`}
                          >
                            <span>💻 {isId ? "Online" : "Online"}</span>
                            <span className="text-[10px] opacity-80">({onlineCount})</span>
                          </button>
                        )}

                        {offlineCount > 0 && (
                          <button
                            onClick={() => setPreviewTab("offline")}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                              previewTab === "offline"
                                ? "bg-accent-dark text-white shadow-xs"
                                : "text-accent-dark hover:bg-accent/10"
                            }`}
                          >
                            <span>🏛️ {isId ? "Offline" : "Offline"}</span>
                            <span className="text-[10px] opacity-80">({offlineCount})</span>
                          </button>
                        )}
                      </div>

                      <span className="text-[11px] font-semibold text-gray-400 hidden sm:inline">
                        {isId ? "Rangkaian Jadwal Lengkap" : "Complete Schedule Preview"}
                      </span>
                    </div>

                    {/* Milestones Stepper Content */}
                    <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
                      {displayItems.length === 0 ? (
                        <div className="text-center py-12 text-gray-400">
                          <p className="text-sm font-semibold">
                            {isId ? "Tidak ada jadwal untuk kategori ini." : "No milestones for this filter."}
                          </p>
                        </div>
                      ) : (
                        <ol className="relative space-y-4 before:content-[''] before:absolute before:left-[27px] before:top-4 before:bottom-4 before:w-0.5 before:bg-gradient-to-b before:from-primary/30 before:via-teal/30 before:to-primary/10">
                          {displayItems.map((m, idx) => {
                            const isOfflineItem = (m.jalur || "").toLowerCase() === "offline";
                            const isOnlineItem = (m.jalur || "").toLowerCase() === "online";
                            const isNewGroup =
                              previewTab === "all" &&
                              onlineCount > 0 &&
                              offlineCount > 0 &&
                              (idx === 0 ||
                                (displayItems[idx - 1]?.jalur || "").toLowerCase() !==
                                  (m.jalur || "").toLowerCase());

                            const dateObj = m.tanggal ? new Date(`${m.tanggal.slice(0, 10)}T12:00:00`) : null;
                            const dayNumber = dateObj ? dateObj.getDate() : "--";
                            const monthShort = dateObj
                              ? dateObj.toLocaleDateString(isId ? "id-ID" : "en-US", { month: "short" })
                              : "";
                            const fullDate = dateObj
                              ? dateObj.toLocaleDateString(isId ? "id-ID" : "en-US", {
                                  weekday: "long",
                                  day: "numeric",
                                  month: "long",
                                  year: "numeric",
                                })
                              : m.tanggal;

                            const timeStr = [m.jam_mulai, m.jam_selesai].filter(Boolean).join(" – ");

                            return (
                              <Fragment key={`${m.milestone}-${m.tanggal}-${idx}`}>
                                {isNewGroup && (
                                  <li className="relative pl-[70px] pt-3 pb-1 first:pt-0 list-none">
                                    <div
                                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold shadow-xs border ${
                                        isOnlineItem
                                          ? "bg-teal/10 text-teal-dark border-teal/30"
                                          : isOfflineItem
                                            ? "bg-accent/15 text-accent-dark border border-accent/30"
                                            : "bg-gray-100 text-gray-700 border border-gray-200"
                                      }`}
                                    >
                                      <span>{isOnlineItem ? "💻" : isOfflineItem ? "🏛️" : "📅"}</span>
                                      <span className="uppercase tracking-wider font-extrabold text-[11px]">
                                        {isOnlineItem
                                          ? isId
                                            ? "Rangkaian Jadwal Online"
                                            : "Online Milestones Schedule"
                                          : isOfflineItem
                                            ? isId
                                              ? "Rangkaian Jadwal Offline"
                                              : "Offline Milestones Schedule"
                                            : isId
                                              ? "Jadwal Lainnya"
                                              : "Other Schedule"}
                                      </span>
                                    </div>
                                  </li>
                                )}

                                <li className="relative flex items-start gap-4">
                                  {/* Date Block Node */}
                                  <div
                                    className={`flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl border text-center shadow-xs z-10 ${
                                      isOfflineItem
                                        ? "bg-gradient-to-br from-amber-50 to-orange-50 border-accent/30 text-accent-dark"
                                        : "bg-gradient-to-br from-primary/5 to-teal/10 border-primary/20 text-primary"
                                    }`}
                                  >
                                    <span className="text-lg font-black leading-none">{dayNumber}</span>
                                    <span className="mt-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                                      {monthShort}
                                    </span>
                                  </div>

                                  {/* Detail Card */}
                                  <div
                                    className={`flex-1 rounded-2xl p-4 border transition-all ${
                                      isOfflineItem
                                        ? "bg-amber-50/40 border-accent/25 hover:border-accent/40"
                                        : "bg-white border-gray-200/90 hover:border-primary/30 shadow-xs"
                                    }`}
                                  >
                                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1.5">
                                      <h4 className="text-sm font-bold text-gray-900 leading-snug">
                                        {rapiJudul(m.milestone, previewComp.shortName)}
                                      </h4>
                                      {m.jalur && (
                                        <span
                                          className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider shrink-0 ${
                                            isOfflineItem
                                              ? "bg-accent/15 text-accent-dark border border-accent/30"
                                              : isOnlineItem
                                                ? "bg-teal/15 text-teal-dark border border-teal/30"
                                                : "bg-gray-100 text-gray-700 border border-gray-200"
                                          }`}
                                        >
                                          {m.jalur}
                                        </span>
                                      )}
                                    </div>

                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-600">
                                      <span className="font-semibold text-primary">
                                        📅 {fullDate}
                                      </span>
                                      {timeStr && (
                                        <span className="inline-flex items-center gap-1 font-medium text-gray-700">
                                          <Clock size={12} className="text-gray-400" />
                                          {timeStr} WIB
                                        </span>
                                      )}
                                      {m.lokasi && (
                                        <span className="inline-flex items-center gap-1 font-medium text-gray-700">
                                          <MapPin size={12} className="text-gray-400" />
                                          {m.lokasi}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </li>
                              </Fragment>
                            );
                          })}
                        </ol>
                      )}
                    </div>
                  </>
                );
              })()}

              {/* Modal Action Footer */}
              <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-gray-100 bg-gray-50/80 px-6 py-4">
                <button
                  onClick={() => setPreviewComp(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-200/80 transition-all cursor-pointer"
                >
                  {isId ? "Tutup" : "Close"}
                </button>

                {previewComp.registrationStatus === "open" && (
                  <a
                    href={getValidEventRegistrationUrl(
                      previewComp.slug,
                      previewComp.registrationUrl,
                      previewComp.websiteUrl
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold gradient-hero text-white hover:opacity-95 shadow-md shadow-primary/20 transition-all"
                  >
                    {isId ? "Daftar Sekarang →" : "Register Now →"}
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
