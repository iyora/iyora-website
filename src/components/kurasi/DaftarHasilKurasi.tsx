"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Star, FolderOpen, ExternalLink } from "lucide-react";
import type { HasilKurasi } from "@/lib/kurasiDashboard";

/**
 * Daftar edisi olimpiade yang sudah selesai dikurasi Puspresnas dan berbintang
 * (2026-11-17). Data dari API dashboard (`ambilHasilKurasi`), dikelompokkan per
 * tahun. `penyaring` menampilkan pilihan ajang (halaman /kurasi).
 */
export function Bintang({ n, ukuran = 20 }: { n: number; ukuran?: number }) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={`${n}`}>
      {Array.from({ length: n }).map((_, i) => (
        <Star key={i} size={ukuran} className="fill-amber-300 text-amber-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.22)]" />
      ))}
    </span>
  );
}

export default function DaftarHasilKurasi({ hasil, penyaring = false }: { hasil: HasilKurasi[]; penyaring?: boolean }) {
  const t = useTranslations("kurasi");
  const locale = useLocale();
  const [ajang, setAjang] = useState("");
  const pilihan = useMemo(() => [...new Set(hasil.map((h) => h.akronim))].sort(), [hasil]);
  const tampil = ajang ? hasil.filter((h) => h.akronim === ajang) : hasil;
  const perTahun = useMemo(() => {
    const m = new Map<string, HasilKurasi[]>();
    for (const h of tampil) m.set(h.tahun, [...(m.get(h.tahun) ?? []), h]);
    return [...m.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  }, [tampil]);
  const skor = (s: number) => s.toLocaleString(locale === "en" ? "en-US" : "id-ID", { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  const tgl = (iso: string) =>
    new Date(iso).toLocaleDateString(locale === "en" ? "en-GB" : "id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });

  if (!hasil.length) return null;

  return (
    <div>
      {penyaring && pilihan.length > 1 && (
        <div className="mb-8 flex flex-wrap justify-center gap-2" role="group" aria-label={t("hasil_saring")}>
          {["", ...pilihan].map((a) => (
            <button
              key={a || "semua"}
              type="button"
              onClick={() => setAjang(a)}
              aria-pressed={ajang === a}
              className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
                ajang === a ? "border-primary bg-primary text-white" : "border-gray-200 bg-white text-gray-600 hover:border-primary hover:text-primary"
              }`}
            >
              {a || t("hasil_semua")}
            </button>
          ))}
        </div>
      )}

      <div className="space-y-10">
        {perTahun.map(([tahun, daftar]) => (
          <section key={tahun}>
            <h3 className="mb-4 flex items-center gap-3 text-lg font-extrabold text-primary">
              {t("hasil_edisi", { tahun })}
              <span className="h-px flex-1 bg-purple-100" />
              <span className="text-xs font-semibold text-gray-400">{t("hasil_jumlah", { n: daftar.length })}</span>
            </h3>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {daftar.map((h) => (
                <li
                  key={`${h.akronim}-${h.tahun}`}
                  className="gradient-hero relative overflow-hidden flex flex-col rounded-2xl border border-white/25 p-5 text-white shadow-md shadow-primary/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/25"
                >
                  {/* Decorative subtle glow matching website theme */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-white/12 blur-xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/20"
                  />

                  <div className="relative z-10 flex flex-1 flex-col">
                    <div className="min-w-0">
                      <p className="text-xl font-extrabold text-white tracking-tight">{h.akronim} {h.tahun}</p>
                      <p className="mt-0.5 text-[13px] leading-snug text-white/85">{h.nama}</p>
                    </div>
                    <dl className="mt-4 grid grid-cols-2 items-center gap-3 rounded-xl border border-white/22 bg-white/14 backdrop-blur-md p-3.5 text-[13px]">
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-wide text-white/80">{t("hasil_predikat")}</dt>
                        <dd className="mt-0.5 font-extrabold text-white">{t("hasil_bintang", { n: h.bintang })}</dd>
                      </div>
                      <div className="flex items-center justify-end sm:justify-start">
                        <Bintang n={h.bintang} ukuran={22} />
                      </div>
                    </dl>
                    {h.selesai && <p className="mt-3 text-xs text-white/80">{t("hasil_selesai", { tgl: tgl(h.selesai) })}</p>}
                    {(h.dokumen || h.situs) && (
                      <div className="mt-auto flex flex-wrap gap-2 pt-4 text-xs font-semibold">
                        {h.dokumen && (
                          <a
                            href={h.dokumen}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-white transition hover:bg-white/25"
                          >
                            <FolderOpen size={13} />{t("hasil_dokumen")}
                          </a>
                        )}
                        {h.situs && (
                          <a
                            href={h.situs}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-bold text-primary shadow-sm transition hover:bg-white/90"
                          >
                            <ExternalLink size={13} />{t("hasil_situs")}
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
