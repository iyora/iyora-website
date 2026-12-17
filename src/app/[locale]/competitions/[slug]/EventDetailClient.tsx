"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  GraduationCap,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
  Tag,
  Trophy,
  Users,
  Wallet,
} from "lucide-react";
import type { CompetitionDetailData, CompetitionFeePackage, CompetitionTimelineMilestone } from "@/lib/supabase";
import { getValidEventRegistrationUrl } from "@/lib/supabase";

interface EventDetailClientProps {
  event: CompetitionDetailData;
  locale: "id" | "en";
}

function formatDate(dateStr: string | null | undefined, locale: "id" | "en"): string {
  if (!dateStr) return locale === "id" ? "Segera diumumkan" : "To be announced";
  const d = new Date(dateStr.length <= 10 ? `${dateStr}T00:00:00Z` : dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString(locale === "en" ? "en-US" : "id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function formatShortDate(dateStr: string | null | undefined, locale: "id" | "en"): string {
  if (!dateStr) return "-";
  const d = new Date(dateStr.length <= 10 ? `${dateStr}T00:00:00Z` : dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString(locale === "en" ? "en-GB" : "id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

function formatPrice(pkg: CompetitionFeePackage, locale: "id" | "en"): string {
  const isIdr = pkg.origin === "indonesian" || pkg.price >= 10000;
  if (isIdr) {
    return `Rp ${pkg.price.toLocaleString("id-ID")}`;
  }
  return `$${pkg.price.toLocaleString("en-US")} USD`;
}

export default function EventDetailClient({ event, locale }: EventDetailClientProps) {
  const isId = locale === "id";
  const isOpen = event.registrationStatus === "open";
  const isComing = event.registrationStatus === "coming_soon";
  const regUrl = getValidEventRegistrationUrl(event.slug, event.registrationUrl, event.websiteUrl);

  const [timelineMode, setTimelineMode] = useState<"all" | "online" | "offline">("all");

  const hasIndonesianPkg = event.packages.some((p) => p.origin === "indonesian" || p.price >= 10000);
  const hasInternationalPkg = event.packages.some((p) => p.origin === "international" && p.price < 10000);
  const [feeOrigin, setFeeOrigin] = useState<"all" | "indonesian" | "international">(
    hasIndonesianPkg && hasInternationalPkg ? (isId ? "indonesian" : "all") : "all"
  );

  const filteredTimeline = useMemo(() => {
    const sorted = [...event.detailedTimeline].sort((a, b) =>
      String(a.tanggal || "").localeCompare(String(b.tanggal || "")) ||
      String(a.jam_mulai || "").localeCompare(String(b.jam_mulai || ""))
    );
    if (timelineMode === "all") return sorted;
    return sorted.filter((m) => !m.jalur || m.jalur.toLowerCase() === timelineMode);
  }, [event.detailedTimeline, timelineMode]);

  const hasModeSplit = useMemo(
    () =>
      event.detailedTimeline.some((m) => m.jalur?.toLowerCase() === "online") &&
      event.detailedTimeline.some((m) => m.jalur?.toLowerCase() === "offline"),
    [event.detailedTimeline]
  );

  const filteredPackages = useMemo(() => {
    if (feeOrigin === "all") return event.packages;
    return event.packages.filter((p) =>
      feeOrigin === "indonesian"
        ? p.origin === "indonesian" || p.price >= 10000
        : p.origin === "international" && p.price < 10000
    );
  }, [event.packages, feeOrigin]);

  const descriptionParagraphs = useMemo(() => {
    if (event.description) {
      return event.description.split(/\n+/).map((p) => p.trim()).filter(Boolean);
    }
    const levelLabel =
      event.level === "international"
        ? isId ? "tingkat internasional" : "international"
        : event.level === "world"
          ? isId ? "tingkat dunia" : "world-level"
          : event.level === "madrasah"
            ? isId ? "tingkat madrasah nasional" : "national madrasah"
            : isId ? "tingkat nasional" : "national";
    return [
      isId
        ? `${event.name} (${event.shortName}) adalah kompetisi olimpiade sains ${levelLabel} yang diselenggarakan oleh IYORA (Indonesian Youth Outstanding Recognition Association) untuk mengasah potensi, kemampuan analitis, dan prestasi akademik generasi muda.`
        : `${event.name} (${event.shortName}) is a ${levelLabel} science olympiad organized by IYORA (Indonesian Youth Outstanding Recognition Association) dedicated to advancing young students' scientific reasoning and academic excellence.`,
    ];
  }, [event, isId]);

  const statusBadge = isOpen
    ? {
        label: isId ? "Pendaftaran Dibuka" : "Registration Open",
        cls: "bg-emerald-400/20 text-emerald-100 border-emerald-300/40",
        dot: "bg-emerald-300 animate-pulse",
      }
    : isComing
      ? {
          label: isId ? "Segera Dibuka" : "Coming Soon",
          cls: "bg-amber-400/20 text-amber-100 border-amber-300/40",
          dot: "bg-amber-300",
        }
      : {
          label: isId ? "Ditutup / Selesai" : "Closed / Completed",
          cls: "bg-white/15 text-white/85 border-white/25",
          dot: "bg-gray-300",
        };

  const levelBadgeText =
    event.level === "international"
      ? isId ? "Internasional" : "International"
      : event.level === "world"
        ? isId ? "Dunia" : "World"
        : event.level === "madrasah"
          ? "Madrasah"
          : isId ? "Nasional" : "National";

  const modeLabel =
    event.participationMode === "hybrid"
      ? isId ? "Hybrid (Daring & Luring)" : "Hybrid (Online & Offline)"
      : event.participationMode === "online"
        ? isId ? "Daring (Online)" : "Online"
        : event.participationMode === "offline"
          ? isId ? "Luring (Offline)" : "Offline"
          : isId ? "Daring & Luring" : "Online & Offline";

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f6f3fc] via-[#fbfafe] to-white">
      {/* ── Hero Banner ── */}
      <section className="gradient-hero relative overflow-hidden pt-28 pb-20 md:pt-34 md:pb-24 text-white px-6">
        {event.bannerUrl && (
          <>
            <div
              className="absolute inset-0 bg-cover bg-center opacity-30 scale-105 blur-[1px] pointer-events-none"
              style={{ backgroundImage: `url(${event.bannerUrl})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a0d33]/95 via-[#381d66]/70 to-[#15535d]/60 pointer-events-none" />
          </>
        )}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff18_1px,transparent_1px)] [background-size:22px_22px] opacity-30" />
        <div className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl animate-balloon-1" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-teal-light/25 blur-3xl animate-balloon-2" />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center gap-3 mb-7 text-xs font-semibold text-white/80">
            <Link
              href={`/${locale}/competitions/timeline`}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/12 px-3.5 py-1.5 backdrop-blur-md hover:bg-white/22 hover:text-white transition-all"
            >
              <ArrowLeft size={13} />
              <span>{isId ? "Kembali ke Daftar Event" : "Back to Events"}</span>
            </Link>
            <Link
              href={`/${locale}/competitions`}
              className="hover:text-white transition-colors underline underline-offset-4"
            >
              {isId ? "Semua Kompetisi" : "All Competitions"}
            </Link>
          </div>

          <div className="rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl p-6 sm:p-8 shadow-2xl shadow-black/20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row sm:items-start gap-5">
              {event.logoUrl ? (
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-white p-2.5 shadow-xl shadow-black/25 flex items-center justify-center shrink-0">
                  <img
                    src={event.logoUrl}
                    alt={event.shortName}
                    className="w-full h-full object-contain"
                  />
                </div>
              ) : (
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-white/15 border border-white/30 backdrop-blur-md flex items-center justify-center text-3xl font-black shrink-0">
                  {event.shortName}
                </div>
              )}

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold backdrop-blur-sm ${statusBadge.cls}`}>
                    <span className={`h-2 w-2 rounded-full ${statusBadge.dot}`} />
                    {statusBadge.label}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/14 px-3 py-1 text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
                    <Globe size={12} />
                    {levelBadgeText}
                  </span>
                  {event.year && (
                    <span className="rounded-full border border-white/25 bg-white/14 px-3 py-1 text-xs font-bold backdrop-blur-sm">
                      {event.year}
                    </span>
                  )}
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight drop-shadow-sm">
                  {event.shortName} — {event.name}
                </h1>
              </div>
            </div>

            {/* Hero Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {event.websiteUrl && (
                <a
                  href={event.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/14 px-5 py-2.5 text-sm font-bold text-white backdrop-blur-md hover:bg-white/25 transition-all"
                >
                  <ExternalLink size={15} />
                  <span>{isId ? "Situs Resmi" : "Official Website"}</span>
                </a>
              )}
              {isOpen && (
                <a
                  href={regUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-extrabold text-primary shadow-xl shadow-black/20 hover:bg-white/95 hover:-translate-y-0.5 transition-all"
                >
                  <span>{isId ? "Daftar Sekarang" : "Register Now"}</span>
                  <ArrowRight size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Content Container ── */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 -mt-8 pb-20 space-y-8">
        {/* Quick Highlights Strip */}
        <div className="rounded-3xl border border-[#e7dff4] bg-white shadow-lg shadow-primary/5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#efeaf8] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
              <Calendar size={17} />
            </div>
            <div className="min-w-0">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-gray-400">
                {isId ? "Periode Pendaftaran" : "Registration Period"}
              </p>
              <p className="mt-1 text-[13.5px] font-bold text-gray-900 leading-snug">
                {event.registrationOpenAt && event.registrationCloseAt
                  ? `${formatShortDate(event.registrationOpenAt, locale)} – ${formatShortDate(event.registrationCloseAt, locale)}`
                  : formatDate(event.registrationCloseAt || event.registrationOpenAt, locale)}
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-gray-500">
                {statusBadge.label}
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-5 flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal/15 text-teal-dark flex items-center justify-center shrink-0 mt-0.5">
              <GraduationCap size={17} />
            </div>
            <div className="min-w-0">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-gray-400">
                {isId ? "Jenjang Peserta" : "Education Levels"}
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {(event.educationLevels.length > 0
                  ? event.educationLevels.map((lvl) => lvl.replace(/\s+School$/i, ""))
                  : isId
                    ? ["SD", "SMP", "SMA", "Mahasiswa"]
                    : ["Elementary", "Junior High", "Senior High", "University"]
                ).map((lvl) => (
                  <span
                    key={lvl}
                    className="rounded-full bg-[#f4f0fb] px-2 py-0.5 text-[11px] font-bold text-gray-700"
                  >
                    {lvl}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-5 flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles size={17} />
            </div>
            <div className="min-w-0">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-gray-400">
                {isId ? "Moda Pelaksanaan" : "Format / Mode"}
              </p>
              <p className="mt-1 text-[13.5px] font-bold text-gray-900 leading-snug">
                {event.participationMode === "hybrid"
                  ? "Hybrid"
                  : event.participationMode === "online"
                    ? isId ? "Daring (Online)" : "Online"
                    : event.participationMode === "offline"
                      ? isId ? "Luring (Offline)" : "Offline"
                      : modeLabel}
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-gray-500">
                {event.participationMode === "hybrid"
                  ? isId ? "Tersedia Daring & Luring" : "Online & Offline Available"
                  : event.locationOnline || (isId ? "Sesuai Jadwal Resmi" : "Official Schedule")}
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-5 flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
              <MapPin size={17} />
            </div>
            <div className="min-w-0">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-gray-400">
                {isId ? "Lokasi / Platform" : "Venue / Platform"}
              </p>
              <p
                className="mt-1 text-[13px] font-bold text-gray-900 leading-snug line-clamp-2"
                title={event.locationOffline || event.locationOnline || undefined}
              >
                {event.locationOffline || event.locationOnline || (isId ? "Daring & Luring" : "Online & Offline")}
              </p>
              {event.locationOffline && event.locationOnline && (
                <p className="mt-0.5 text-[11px] font-medium text-gray-500 truncate">
                  + {event.locationOnline}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* ── 1. Penjelasan Event ── */}
        <section className="rounded-3xl border border-[#e7dff4] bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
              <Info size={20} />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
                {isId ? "Penjelasan Event" : "About the Event"}
              </h2>
              <p className="text-xs text-gray-500">
                {isId ? `Latar belakang, tujuan, dan bidang lomba ${event.shortName}` : `Overview, objectives, and competition fields of ${event.shortName}`}
              </p>
            </div>
          </div>

          <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-gray-600">
            {descriptionParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {event.objectives.length > 0 && (
            <div className="rounded-2xl border border-purple-100 bg-purple-50/50 p-5">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-primary mb-3">
                {isId ? "Tujuan Penyelenggaraan" : "Objectives"}
              </h3>
              <ul className="space-y-2">
                {event.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle2 size={16} className="text-teal shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(event.subjects.length > 0 || event.category) && (
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-gray-500 mb-3">
                <BookOpen size={13} className="text-teal" />
                {isId ? "Bidang Lomba & Jenjang Pendidikan" : "Competition Subjects & Education Levels"}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {event.subjects.length > 0 ? (
                  event.subjects.map((sub) => {
                    const lvls = sub.levels.length > 0 ? sub.levels : event.educationLevels;
                    return (
                      <div
                        key={sub.name}
                        className="rounded-2xl border border-[#e6ddf5] bg-[#faf8fe] p-3.5 flex flex-col justify-between gap-2.5"
                      >
                        <div className="flex items-center gap-2 text-sm font-extrabold text-primary">
                          <Tag size={13} className="shrink-0 text-teal" />
                          <span>{sub.name}</span>
                        </div>
                        {lvls.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {lvls.map((lvl) => (
                              <span
                                key={lvl}
                                className="inline-flex items-center gap-1 rounded-full border border-teal/25 bg-teal/10 px-2.5 py-0.5 text-[11px] font-bold text-teal-dark"
                              >
                                <GraduationCap size={11} />
                                {lvl}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="rounded-2xl border border-[#e6ddf5] bg-[#faf8fe] p-3.5 flex flex-col gap-2.5">
                    <div className="flex items-center gap-2 text-sm font-extrabold text-primary">
                      <Tag size={13} className="shrink-0 text-teal" />
                      <span>{event.category}</span>
                    </div>
                    {event.educationLevels.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {event.educationLevels.map((lvl) => (
                          <span
                            key={lvl}
                            className="inline-flex items-center gap-1 rounded-full border border-teal/25 bg-teal/10 px-2.5 py-0.5 text-[11px] font-bold text-teal-dark"
                          >
                            <GraduationCap size={11} />
                            {lvl}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        {/* ── 2. Timeline & Jadwal Event ── */}
        <section className="rounded-3xl border border-[#e7dff4] bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-teal/15 text-teal-dark flex items-center justify-center">
                <Clock size={20} />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
                  {isId ? "Timeline Event" : "Event Timeline"}
                </h2>
                <p className="text-xs text-gray-500">
                  {isId ? "Rangkaian jadwal penting dan sesi pelaksanaan" : "Key milestones and detailed event schedule"}
                </p>
              </div>
            </div>

            {hasModeSplit && (
              <div className="inline-flex gap-1 rounded-xl border border-gray-200 bg-gray-50 p-1 self-start">
                {(["all", "online", "offline"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setTimelineMode(m)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                      timelineMode === m
                        ? "bg-primary text-white shadow-xs"
                        : "text-gray-600 hover:text-primary"
                    }`}
                  >
                    {m === "all"
                      ? isId ? "Semua" : "All"
                      : m === "online"
                        ? isId ? "Daring" : "Online"
                        : isId ? "Luring" : "Offline"}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Key Dates Strip */}
          {event.keyDates.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {event.keyDates.map((kd, i) => (
                <div
                  key={`${kd.milestone}-${i}`}
                  className="rounded-2xl border border-[#ece5f6] bg-[#faf8fe] p-3.5"
                >
                  <p className="text-[11px] font-bold text-primary">
                    {formatShortDate(kd.tanggal, locale)}
                  </p>
                  <p className="mt-1 text-xs font-bold text-gray-900 leading-snug">
                    {kd.milestone}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Detailed Schedule List */}
          {filteredTimeline.length > 0 ? (
            <ol className="relative pl-6 border-l-2 border-primary/20 space-y-4">
              {filteredTimeline.map((item, idx) => (
                <li key={`${item.milestone}-${idx}`} className="relative">
                  <span className="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-gradient-to-br from-primary to-teal shadow-xs" />
                  <div className="rounded-2xl border border-[#efeaf8] bg-[#fcfbfe] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-xs font-extrabold text-primary">
                          {formatDate(item.tanggal, locale)}
                        </span>
                        {item.jalur && (
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                              item.jalur.toLowerCase() === "online"
                                ? "bg-teal/15 text-teal-dark"
                                : "bg-amber-500/15 text-amber-700"
                            }`}
                          >
                            {item.jalur}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-bold text-gray-900">{item.milestone}</p>
                      {item.keterangan && (
                        <p className="mt-1 text-xs text-gray-500">{item.keterangan}</p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 shrink-0">
                      {item.jam_mulai && (
                        <span className="inline-flex items-center gap-1 tabular-nums font-semibold">
                          <Clock size={12} className="text-primary" />
                          {item.jam_mulai}
                          {item.jam_selesai ? ` – ${item.jam_selesai}` : ""} WIB
                        </span>
                      )}
                      {item.lokasi && (
                        <span className="inline-flex items-center gap-1 max-w-xs truncate">
                          <MapPin size={12} className="text-amber-500 shrink-0" />
                          <span className="truncate">{item.lokasi}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          ) : event.keyDates.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50/70 p-6 text-center text-sm text-gray-500">
              {isId
                ? "Jadwal terperinci akan diumumkan segera."
                : "Detailed event schedule will be announced soon."}
            </div>
          ) : null}
        </section>

        {/* ── 3. Biaya Pendaftaran ── */}
        <section className="rounded-3xl border border-[#e7dff4] bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/15 text-amber-600 flex items-center justify-center">
                <Wallet size={20} />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
                  {isId ? "Biaya Pendaftaran" : "Registration Fees"}
                </h2>
                <p className="text-xs text-gray-500">
                  {isId ? "Pilihan paket pendaftaran dan fasilitas peserta" : "Available registration packages and participant benefits"}
                </p>
              </div>
            </div>

            {hasIndonesianPkg && hasInternationalPkg && (
              <div className="inline-flex gap-1 rounded-xl border border-gray-200 bg-gray-50 p-1 self-start">
                {(
                  [
                    { key: "indonesian", label: isId ? "Indonesia (IDR)" : "Indonesian (IDR)" },
                    { key: "international", label: isId ? "Internasional (USD)" : "International (USD)" },
                    { key: "all", label: isId ? "Semua" : "All" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFeeOrigin(tab.key)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                      feeOrigin === tab.key
                        ? "bg-primary text-white shadow-xs"
                        : "text-gray-600 hover:text-primary"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {filteredPackages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredPackages.map((pkg, idx) => {
                const isOffline = pkg.mode === "offline";
                return (
                  <div
                    key={pkg.id || `${pkg.name}-${idx}`}
                    className="rounded-2xl border border-[#e7dff4] bg-gradient-to-b from-[#faf8fe] to-white p-5 flex flex-col justify-between hover:border-primary/40 hover:shadow-lg transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                            isOffline
                              ? "bg-amber-500/15 text-amber-700"
                              : "bg-teal/15 text-teal-dark"
                          }`}
                        >
                          {pkg.mode || (isId ? "Reguler" : "Standard")}
                        </span>
                        {(pkg.minMembers || pkg.maxMembers) && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-500">
                            <Users size={12} />
                            {pkg.minMembers === pkg.maxMembers
                              ? `${pkg.minMembers} ${isId ? "peserta" : "member"}`
                              : `${pkg.minMembers ?? 1}–${pkg.maxMembers ?? 2} ${isId ? "peserta" : "members"}`}
                          </span>
                        )}
                      </div>

                      <h3 className="text-base font-extrabold text-gray-900 leading-snug">
                        {pkg.name}
                      </h3>

                      <div className="mt-3 mb-4 flex items-baseline gap-1.5">
                        <span className="text-2xl sm:text-3xl font-black text-primary">
                          {formatPrice(pkg, locale)}
                        </span>
                        <span className="text-xs font-medium text-gray-500">
                          {pkg.priceMode === "per_person"
                            ? isId ? "/ peserta" : "/ person"
                            : isId ? "/ tim" : "/ team"}
                        </span>
                      </div>

                      {pkg.benefits.length > 0 && (
                        <ul className="space-y-2 border-t border-gray-100 pt-4 mb-5">
                          {pkg.benefits.map((b, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-2 text-xs text-gray-600 leading-relaxed"
                            >
                              <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {isOpen && (
                      <a
                        href={regUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto inline-flex items-center justify-center gap-1.5 rounded-xl gradient-hero px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-primary/20 hover:opacity-95 transition-all"
                      >
                        <span>{isId ? "Daftar Paket Ini" : "Register Now"}</span>
                        <ArrowRight size={13} />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50/70 p-6 text-center text-sm text-gray-500">
              {isId
                ? "Rincian biaya pendaftaran akan diumumkan segera atau tersedia melalui situs resmi event."
                : "Registration fee details will be announced soon or can be viewed on the official event website."}
            </div>
          )}
        </section>

        {/* ── Awards Showcase Banner & Contact Strip ── */}
        {(event.awards.length > 0 || event.contactEmail || event.contactWhatsapp) && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {event.awards.length > 0 && (
              <section className="gradient-hero relative overflow-hidden rounded-3xl p-6 sm:p-7 text-white shadow-xl shadow-primary/15 border border-white/25">
                <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-white/15 blur-2xl" />
                <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-teal-light/25 blur-2xl" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff1a_1px,transparent_1px)] [background-size:18px_18px] opacity-30" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-white/18 border border-white/30 text-amber-200 flex items-center justify-center backdrop-blur-md shadow-sm">
                        <Trophy size={20} />
                      </div>
                      <div>
                        <h2 className="text-lg font-extrabold tracking-tight">
                          {isId ? "Penghargaan & Medali" : "Official Awards & Medals"}
                        </h2>
                        <p className="text-xs text-white/85">
                          {isId
                            ? "Apresiasi resmi medali & sertifikat prestasi internasional"
                            : "Official medal & recognition certificates for top achievers"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {event.awards.map((a) => {
                      const n = a.name.toLowerCase();
                      const style = n.includes("gold")
                        ? {
                            card: "bg-white/16 border-white/35 hover:bg-white/24",
                            badge: "bg-amber-300/25 border border-amber-200/40",
                            emoji: "🥇",
                            sub: isId ? "Medali Emas" : "Top Distinction",
                          }
                        : n.includes("silver")
                          ? {
                              card: "bg-white/14 border-white/30 hover:bg-white/22",
                              badge: "bg-white/20 border border-white/35",
                              emoji: "🥈",
                              sub: isId ? "Medali Perak" : "High Distinction",
                            }
                          : {
                              card: "bg-white/14 border-white/30 hover:bg-white/22",
                              badge: "bg-orange-300/25 border border-orange-200/40",
                              emoji: "🥉",
                              sub: isId ? "Medali Perunggu" : "Distinction",
                            };
                      return (
                        <div
                          key={a.name}
                          className={`rounded-2xl border backdrop-blur-xl p-3.5 text-center shadow-sm transition-all hover:-translate-y-0.5 ${style.card}`}
                        >
                          <div className={`mx-auto mb-2 w-10 h-10 rounded-xl flex items-center justify-center text-xl ${style.badge}`}>
                            {style.emoji}
                          </div>
                          <p className="text-sm font-extrabold text-white">{a.name}</p>
                          <p className="mt-0.5 text-[11px] font-medium text-white/80">{style.sub}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}

            {(event.contactEmail || event.contactWhatsapp) && (
              <section className="rounded-3xl border border-[#e7dff4] bg-white p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <h2 className="text-lg font-extrabold text-gray-900 mb-1">
                    {isId ? "Butuh Informasi Lebih Lanjut?" : "Need More Information?"}
                  </h2>
                  <p className="text-xs text-gray-500 mb-4">
                    {isId
                      ? `Hubungi tim panitia resmi ${event.shortName} untuk pertanyaan pendaftaran & teknis.`
                      : `Contact the official ${event.shortName} committee for registration or technical inquiries.`}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {event.contactWhatsapp && (
                    <a
                      href={`https://wa.me/${event.contactWhatsapp.replace(/[^\d]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition-colors"
                    >
                      <MessageCircle size={14} />
                      <span>{event.contactWhatsapp}</span>
                    </a>
                  )}
                  {event.contactEmail && (
                    <a
                      href={`mailto:${event.contactEmail}`}
                      className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2 text-xs font-bold text-gray-700 hover:border-primary transition-colors"
                    >
                      <Mail size={14} />
                      <span>{event.contactEmail}</span>
                    </a>
                  )}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
