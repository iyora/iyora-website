"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { ArrowLeft, Calendar, ChevronRight, Download, Eye, FileText } from "lucide-react";
import type { NewsArticle } from "@/lib/supabase";
import type { PressReleaseDokumen } from "@/lib/pressRelease";

function gabungNama(daftar: string[], en: boolean) {
  if (daftar.length < 2) return daftar.join("");
  return `${daftar.slice(0, -1).join(", ")} ${en ? "&" : "dan"} ${daftar[daftar.length - 1]}`;
}

function KartuDokumen({ dok }: { dok: PressReleaseDokumen }) {
  const en = useLocale() === "en";
  const judul = `${en ? "Press Release" : "Siaran Pers"} ${gabungNama(dok.ajang, en)} ${dok.tahun}${dok.batch ? ` Batch ${dok.batch}` : ""}`;
  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-md hover:shadow-xl hover:shadow-primary/15 transition-shadow duration-300 flex flex-col h-full">
      <a href={dok.baca} target="_blank" rel="noopener noreferrer" aria-label={judul} className="relative block w-full aspect-[16/10] bg-gray-100 overflow-hidden flex-shrink-0">
        {dok.cover ? (
          <Image
            src={dok.cover}
            alt=""
            fill
            className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <span className="absolute inset-0 bg-gradient-to-br from-primary via-purple-700 to-indigo-900 flex items-center justify-center">
            <FileText className="w-12 h-12 text-white/50" />
          </span>
        )}
      </a>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-base font-extrabold text-gray-900 mb-2 leading-snug">{judul}</h3>
        <ul className="text-xs text-gray-600 leading-relaxed mb-4 flex-1">
          {dok.namaAjang.map((n) => <li key={n}>{n}</li>)}
        </ul>
        <div className="flex gap-2 pt-4 border-t border-gray-100">
          <a href={dok.baca} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-11 rounded-xl bg-primary text-white text-sm font-bold hover:opacity-90 transition-opacity">
            <Eye size={15} /> {en ? "Read" : "Baca"}
          </a>
          <a href={dok.unduh} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-11 rounded-xl border border-primary/30 text-primary text-sm font-bold hover:bg-primary/5 transition-colors">
            <Download size={15} /> {en ? "Download" : "Unduh"}
          </a>
        </div>
      </div>
    </article>
  );
}

/** Press release / berita per tahun: ditampilkan sebagai card per tahun, klik untuk melihat isinya. */
export interface TeksTahunan {
  /** jumlah: (n) => "3 Siaran Pers" */
  jumlah: (n: number) => string;
  /** tombol kartu tahun: (t) => "Buka Siaran Pers 2025" */
  buka: (t: string) => string;
}

export default function PressReleaseTahunan({ artikel, dokumen = [], kartuArtikel, teks }: {
  artikel: NewsArticle[];
  dokumen?: PressReleaseDokumen[];
  kartuArtikel: (a: NewsArticle) => ReactNode;
  teks?: TeksTahunan;
}) {
  const en = useLocale() === "en";
  const tx: TeksTahunan = teks ?? {
    jumlah: (n) => `${n} ${en ? (n === 1 ? "Press Release" : "Press Releases") : "Siaran Pers"}`,
    buka: (t) => (en ? `Open ${t} Press Releases` : `Buka Siaran Pers ${t}`),
  };
  const [selectedYear, setSelectedYear] = useState<string | null>(null);

  const tahunArtikel = (a: NewsArticle) => a.year || (a.published_at || a.created_at || "").slice(0, 4);
  const tahun = [...new Set([...dokumen.map((d) => d.tahun), ...artikel.map(tahunArtikel)])]
    .filter(Boolean)
    .sort()
    .reverse();

  if (selectedYear && tahun.includes(selectedYear)) {
    const yearArticles = artikel.filter((a) => tahunArtikel(a) === selectedYear);
    const yearDocs = dokumen.filter((d) => d.tahun === selectedYear);
    const total = yearArticles.length + yearDocs.length;

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-200">
          <button
            type="button"
            onClick={() => setSelectedYear(null)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          >
            <ArrowLeft size={15} />
            <span>{en ? "Back to All Years" : "Kembali ke Daftar Tahun"}</span>
          </button>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-extrabold">
              <Calendar size={13} />
              {selectedYear}
            </span>
            <span className="text-xs font-semibold text-gray-500">
              {tx.jumlah(total)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {yearArticles.map((a) => kartuArtikel(a))}
          {yearDocs.map((d) => <KartuDokumen key={d.id} dok={d} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tahun.map((t) => {
        const yearArticles = artikel.filter((a) => tahunArtikel(a) === t);
        const yearDocs = dokumen.filter((d) => d.tahun === t);
        const total = yearArticles.length + yearDocs.length;

        const yearCover =
          yearArticles.find((a) => a.cover_image)?.cover_image ||
          yearDocs.find((d) => d.cover)?.cover ||
          null;

        return (
          <button
            key={t}
            type="button"
            onClick={() => setSelectedYear(t)}
            className="group relative text-left bg-white rounded-3xl border border-gray-200/90 shadow-md hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/40 transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-1.5 cursor-pointer"
          >
            {/* Visual Year Header Banner */}
            <div className="relative w-full h-36 bg-gradient-to-br from-[#1e1b4b] via-primary to-[#0d9488] overflow-hidden p-5 flex flex-col justify-between">
              {yearCover && (
                <Image
                  src={yearCover}
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-cover opacity-25 group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#110e2e]/85 via-primary/65 to-teal-700/70" />

              {/* Decorative watermark year & glow */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -right-2 -bottom-5 text-7xl font-black tracking-tighter text-white/10 group-hover:text-white/15 transition-colors"
              >
                {t}
              </span>
              <div className="pointer-events-none absolute -top-10 -left-10 w-32 h-32 rounded-full bg-white/10 blur-2xl" />

              <div className="relative z-10 flex items-center justify-between gap-2 w-full">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 text-white border border-white/25 backdrop-blur-md">
                  <Calendar size={12} />
                  {en ? `Archive ${t}` : `Arsip ${t}`}
                </span>
                <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-white text-primary shadow-sm">
                  {tx.jumlah(total)}
                </span>
              </div>

              <div className="relative z-10">
                <div className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-none">
                  {t}
                </div>
              </div>
            </div>

            {/* Card Footer CTA */}
            <div className="p-4 sm:p-5 w-full bg-white">
              <div className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-primary to-purple-700 group-hover:opacity-95 text-white text-xs font-extrabold shadow-md shadow-primary/20 transition-all">
                <span>{tx.buka(t)}</span>
                <ChevronRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
