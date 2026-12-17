"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { Download, Eye, FileText } from "lucide-react";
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

/** Press release per tahun: artikel situs lebih dulu, lalu dokumen dari dashboard. */
export default function PressReleaseTahunan({ artikel, dokumen, kartuArtikel }: {
  artikel: NewsArticle[];
  dokumen: PressReleaseDokumen[];
  kartuArtikel: (a: NewsArticle) => ReactNode;
}) {
  const tahunArtikel = (a: NewsArticle) => (a.published_at || a.created_at || "").slice(0, 4);
  const tahun = [...new Set([...dokumen.map((d) => d.tahun), ...artikel.map(tahunArtikel)])].sort().reverse();
  return (
    <div className="space-y-14">
      {tahun.map((t) => (
        <section key={t} aria-labelledby={`press-release-${t}`}>
          <h2 id={`press-release-${t}`} className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-6 pb-3 border-b border-gray-200">
            {t}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {artikel.filter((a) => tahunArtikel(a) === t).map((a) => kartuArtikel(a))}
            {dokumen.filter((d) => d.tahun === t).map((d) => <KartuDokumen key={d.id} dok={d} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
