"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  CalendarCheck2,
  CalendarDays,
  Clock,
  Filter,
  Globe,
  MapPin,
  Sparkles,
  X,
} from "lucide-react";

export type EntriKalender = {
  tanggal: string;
  judul: string;
  jenis: "kegiatan" | "penting";
  jalur: string;
  lokasi: string;
  jam: string;
  akronim: string;
  tahun: string;
  logo: string | null;
  situs: string | null;
};

type Teks = {
  hari: string[];
  kosongHari: string;
  kosongBulan: string;
  eventBulanIni: string;
  /** Templat jumlah agenda, `#` diganti angka: satu / banyak. */
  agendaSatu: string;
  agendaBanyak: string;
  lagi: string;
  penting: string;
  kegiatan: string;
  daring: string;
  luring: string;
  situsResmi: string;
  legendaKegiatan: string;
  legendaPenting: string;
};

type JenisFilter = "all" | "kegiatan" | "penting";

/**
 * Kalender bulan interaktif IYORA dengan tampilan kartu membulat, filter jenis/ajang,
 * indikator visual tanggal penting, dan panel detail agenda harian.
 */
export default function KalenderInteraktif({
  kisi,
  entri,
  hariIni,
  locale,
  teks,
}: {
  kisi: (string | null)[];
  entri: EntriKalender[];
  hariIni: string;
  locale: "id" | "en";
  teks: Teks;
}) {
  const isEn = locale === "en";
  const [jenisFilter, setJenisFilter] = useState<JenisFilter>("all");
  const [akronimFilter, setAkronimFilter] = useState<string | null>(null);

  const entriTersaring = useMemo(() => {
    return entri.filter((e) => {
      if (jenisFilter !== "all" && e.jenis !== jenisFilter) return false;
      if (akronimFilter && e.akronim !== akronimFilter) return false;
      return true;
    });
  }, [entri, jenisFilter, akronimFilter]);

  const perTanggal = useMemo(() => {
    const m = new Map<string, EntriKalender[]>();
    for (const e of entriTersaring) m.set(e.tanggal, [...(m.get(e.tanggal) ?? []), e]);
    return m;
  }, [entriTersaring]);

  const perTanggalPenuh = useMemo(() => {
    const m = new Map<string, EntriKalender[]>();
    for (const e of entri) m.set(e.tanggal, [...(m.get(e.tanggal) ?? []), e]);
    return m;
  }, [entri]);

  const awal = useMemo(() => {
    if (perTanggalPenuh.has(hariIni)) return hariIni;
    const nanti = [...perTanggalPenuh.keys()].find((t) => t >= hariIni);
    return nanti ?? [...perTanggalPenuh.keys()][0] ?? kisi.find(Boolean) ?? hariIni;
  }, [perTanggalPenuh, hariIni, kisi]);

  const [pilih, setPilih] = useState(awal);

  /* Satu baris per edisi: rentang tanggal kemunculannya di bulan ini. */
  const edisiBulan = useMemo(() => {
    const m = new Map<string, { e: EntriKalender; dari: string; sampai: string; n: number }>();
    for (const e of entri) {
      const k = `${e.akronim} ${e.tahun}`;
      const x = m.get(k);
      if (!x) m.set(k, { e, dari: e.tanggal, sampai: e.tanggal, n: 1 });
      else {
        x.sampai = e.tanggal > x.sampai ? e.tanggal : x.sampai;
        x.n++;
      }
    }
    return [...m.values()].sort((a, b) => a.dari.localeCompare(b.dari));
  }, [entri]);

  const fmt = (iso: string, o: Intl.DateTimeFormatOptions) =>
    new Date(`${iso}T00:00:00Z`).toLocaleDateString(isEn ? "en-GB" : "id-ID", { timeZone: "UTC", ...o });

  const rentang = (a: string, b: string) =>
    a === b ? fmt(a, { day: "numeric", month: "short" }) : `${fmt(a, { day: "numeric" })}–${fmt(b, { day: "numeric", month: "short" })}`;

  const agendaHari = perTanggal.get(pilih) ?? [];
  const jumlah = (n: number) => (n === 1 ? teks.agendaSatu : teks.agendaBanyak).replace("#", String(n));
  const tanggalTerdekat = useMemo(() => {
    const daftar = [...perTanggal.keys()].sort();
    return daftar.find((t) => t >= hariIni) ?? daftar[0] ?? null;
  }, [perTanggal, hariIni]);

  const filterLabelSemua = isEn ? "All" : "Semua";

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
      {/* ── Kartu Kalender Utama ── */}
      <div className="rounded-3xl border border-[#e7dff4] bg-white p-4 sm:p-6 shadow-[0_24px_60px_-15px_rgba(102,68,155,0.14)]">
        {/* Toolbar Filter & Legenda */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#f1ecfa]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#8b7aa8]">
              <Filter size={12} />
              {isEn ? "Filter" : "Filter"}
            </span>
            {(
              [
                { id: "all", label: filterLabelSemua, dot: null },
                { id: "kegiatan", label: teks.legendaKegiatan, dot: "bg-[#39bcbe]" },
                { id: "penting", label: teks.legendaPenting, dot: "bg-[#fb9722]" },
              ] as const
            ).map((opt) => {
              const active = jenisFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setJenisFilter(opt.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#66449b] text-white shadow-sm shadow-[#66449b]/25"
                      : "bg-[#f6f3fc] text-[#5e5275] hover:bg-[#ece6f8]"
                  }`}
                >
                  {opt.dot && <span className={`h-2 w-2 rounded-full ${active ? "bg-white" : opt.dot}`} />}
                  <span>{opt.label}</span>
                </button>
              );
            })}

            {akronimFilter && (
              <button
                type="button"
                onClick={() => setAkronimFilter(null)}
                className="inline-flex items-center gap-1 rounded-full border border-[#39bcbe]/40 bg-[#39bcbe]/12 px-2.5 py-1 text-xs font-bold text-[#1f7d7f] hover:bg-[#39bcbe]/20 transition-colors cursor-pointer"
              >
                <span>{akronimFilter}</span>
                <X size={12} />
              </button>
            )}
          </div>

          <div className="hidden sm:flex items-center gap-3 text-[11.5px] font-medium text-[#7c7291]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#66449b] to-[#39bcbe]" />
              {isEn ? "Today" : "Hari ini"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border-2 border-[#39bcbe] bg-[#39bcbe]/20" />
              {isEn ? "Selected" : "Dipilih"}
            </span>
          </div>
        </div>

        {/* Header Hari */}
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2 mb-2">
          {teks.hari.map((h, idx) => {
            const isWeekend = idx >= 5;
            return (
              <div
                key={h}
                className={`rounded-xl py-2 text-center text-[11px] font-bold tracking-wider uppercase ${
                  isWeekend
                    ? "bg-[#fff7ed] text-[#d97706]"
                    : "bg-[#f6f3fc] text-[#66449b]/80"
                }`}
              >
                {h}
              </div>
            );
          })}
        </div>

        {/* Kisi Tanggal */}
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {kisi.map((tgl, i) => {
            if (!tgl) {
              return (
                <div
                  key={i}
                  className="h-14 sm:h-[94px] rounded-2xl border border-dashed border-[#efeaf7] bg-[#fbf9fe]/60"
                />
              );
            }

            const isi = perTanggal.get(tgl) ?? [];
            const unikMap = new Map<string, { akronim: string; adaPenting: boolean }>();
            for (const item of isi) {
              const prev = unikMap.get(item.akronim);
              unikMap.set(item.akronim, {
                akronim: item.akronim,
                adaPenting: Boolean(prev?.adaPenting || item.jenis === "penting"),
              });
            }
            const unik = [...unikMap.values()];
            const adaPenting = isi.some((e) => e.jenis === "penting");
            const terpilih = tgl === pilih;
            const adalahHariIni = tgl === hariIni;
            const isWeekend = i % 7 >= 5;

            return (
              <button
                key={i}
                type="button"
                onClick={() => setPilih(tgl)}
                aria-pressed={terpilih}
                aria-label={`${fmt(tgl, { day: "numeric", month: "long" })}${isi.length ? ` — ${jumlah(isi.length)}` : ""}`}
                className={`group relative flex h-14 sm:h-[94px] flex-col justify-between rounded-2xl border p-1.5 sm:p-2 text-left transition-all duration-200 cursor-pointer ${
                  terpilih
                    ? "border-2 border-[#39bcbe] bg-gradient-to-br from-[#39bcbe]/12 via-[#66449b]/5 to-white shadow-md shadow-[#39bcbe]/15 ring-2 ring-[#39bcbe]/15"
                    : isi.length > 0
                      ? "border-[#e6ddf5] bg-gradient-to-b from-white to-[#faf8fe] hover:border-[#66449b]/45 hover:shadow-md hover:-translate-y-0.5"
                      : "border-[#f1ecf9] bg-white hover:border-[#d9cef0] hover:bg-[#fcfaff]"
                }`}
              >
                {/* Baris atas: angka tanggal + indikator penting */}
                <div className="flex w-full items-center justify-between gap-1">
                  <span
                    className={`tabular-nums grid h-6 w-6 place-items-center rounded-full text-[12px] transition-colors ${
                      adalahHariIni
                        ? "bg-gradient-to-br from-[#66449b] to-[#39bcbe] font-bold text-white shadow-sm"
                        : terpilih
                          ? "bg-[#39bcbe] font-bold text-white"
                          : isWeekend
                            ? "font-semibold text-[#d97706]"
                            : "font-semibold text-gray-700 group-hover:text-[#66449b]"
                    }`}
                  >
                    {Number(tgl.slice(8))}
                  </span>

                  {adaPenting && (
                    <span
                      className="hidden sm:inline-block h-2 w-2 rounded-full bg-[#fb9722] ring-2 ring-[#fb9722]/25"
                      title={teks.penting}
                    />
                  )}
                </div>

                {/* Ponsel: titik berwarna */}
                {isi.length > 0 && (
                  <div className="flex items-center justify-center gap-1 sm:hidden">
                    {unik.slice(0, 3).map((u) => (
                      <span
                        key={u.akronim}
                        className={`h-1.5 w-1.5 rounded-full ${u.adaPenting ? "bg-[#fb9722]" : "bg-[#39bcbe]"}`}
                      />
                    ))}
                  </div>
                )}

                {/* Layar lebar: chip ajang berwarna */}
                <div className="hidden w-full flex-col gap-1 sm:flex">
                  {unik.slice(0, 2).map((u) => (
                    <span
                      key={u.akronim}
                      className={`truncate rounded-lg px-1.5 py-0.5 text-[10px] leading-tight font-bold border ${
                        u.adaPenting
                          ? "bg-[#fff4e5] text-[#b45309] border-[#fb9722]/30"
                          : "bg-[#eefafa] text-[#1f7d7f] border-[#39bcbe]/25"
                      }`}
                    >
                      {u.akronim}
                    </span>
                  ))}
                  {unik.length > 2 && (
                    <span className="px-1 text-[9.5px] font-semibold text-[#8b7aa8]">
                      +{unik.length - 2} {teks.lagi}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Panel Samping: Detail Hari & Ringkasan Bulan ── */}
      <aside className="flex flex-col gap-6 lg:sticky lg:top-24">
        {/* Kartu Agenda Hari Terpilih */}
        <div className="overflow-hidden rounded-3xl border border-[#e7dff4] bg-white shadow-[0_20px_50px_-15px_rgba(102,68,155,0.14)]">
          <div className="bg-gradient-to-r from-[#66449b] via-[#5c5aa5] to-[#39bcbe] px-5 py-4 text-white">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/18 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider backdrop-blur-xs">
                <CalendarDays size={11} />
                {pilih === hariIni
                  ? (isEn ? "Today" : "Hari ini")
                  : (isEn ? "Selected Date" : "Tanggal dipilih")}
              </span>
              {agendaHari.length > 0 && (
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-xs">
                  {jumlah(agendaHari.length)}
                </span>
              )}
            </div>
            <p className="mt-2 text-lg font-extrabold tracking-tight capitalize">
              {fmt(pilih, { weekday: "long", day: "numeric", month: "long" })}
            </p>
          </div>

          {agendaHari.length === 0 ? (
            <div className="px-5 py-8 text-center">
              <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-[#f6f3fc] text-[#66449b]">
                <CalendarCheck2 size={22} />
              </div>
              <p className="text-sm font-medium text-gray-600">{teks.kosongHari}</p>
              {tanggalTerdekat && tanggalTerdekat !== pilih && (
                <button
                  type="button"
                  onClick={() => setPilih(tanggalTerdekat)}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#f6f3fc] px-3.5 py-1.5 text-xs font-bold text-[#66449b] hover:bg-[#ebe4fa] transition-colors cursor-pointer"
                >
                  <Sparkles size={12} />
                  {isEn ? "Jump to nearest agenda" : "Lihat agenda terdekat"}
                </button>
              )}
            </div>
          ) : (
            <ul className="max-h-[420px] space-y-2.5 overflow-y-auto p-4">
              {agendaHari.map((e, k) => {
                const isPenting = e.jenis === "penting";
                return (
                  <li
                    key={k}
                    className={`rounded-2xl border p-3.5 transition-all hover:shadow-sm ${
                      isPenting
                        ? "border-[#fb9722]/30 bg-gradient-to-br from-[#fffaf3] to-white"
                        : "border-[#ece5f6] bg-[#fcfbfe] hover:border-[#39bcbe]/40 hover:bg-white"
                    }`}
                  >
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${
                          isPenting
                            ? "bg-[#fb9722]/15 text-[#b45309]"
                            : "bg-[#39bcbe]/15 text-[#1f7d7f]"
                        }`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${isPenting ? "bg-[#fb9722]" : "bg-[#39bcbe]"}`} />
                        {isPenting ? teks.penting : teks.kegiatan}
                      </span>

                      {e.situs ? (
                        <a
                          href={e.situs}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-[#66449b]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#66449b] hover:bg-[#66449b] hover:text-white transition-colors"
                        >
                          <span>{e.akronim} {e.tahun}</span>
                          <ArrowUpRight size={11} />
                        </a>
                      ) : (
                        <span className="rounded-full bg-[#66449b]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#66449b]">
                          {e.akronim} {e.tahun}
                        </span>
                      )}
                    </div>

                    <p className="text-[14px] leading-snug font-semibold text-gray-900">{e.judul}</p>

                    {(e.jam || e.jalur || e.lokasi) && (
                      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-gray-500">
                        {e.jam && (
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Clock size={12} className="text-[#66449b]" />
                            {e.jam} WIB
                          </span>
                        )}
                        {e.jalur && (
                          <span className="inline-flex items-center gap-1">
                            <Globe size={12} className="text-[#39bcbe]" />
                            {e.jalur === "online" ? teks.daring : e.jalur === "offline" ? teks.luring : e.jalur}
                          </span>
                        )}
                        {e.lokasi && (
                          <span className="inline-flex items-center gap-1 truncate max-w-full">
                            <MapPin size={12} className="shrink-0 text-[#fb9722]" />
                            <span className="truncate">{e.lokasi}</span>
                          </span>
                        )}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Kartu Daftar Olimpiade Bulan Ini */}
        <div className="rounded-3xl border border-[#e7dff4] bg-white p-5 shadow-[0_16px_40px_-15px_rgba(102,68,155,0.1)]">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-extrabold tracking-wider text-[#66449b] uppercase">
              {teks.eventBulanIni}
            </p>
            {edisiBulan.length > 0 && (
              <span className="rounded-full bg-[#f6f3fc] px-2.5 py-0.5 text-[11px] font-bold text-[#66449b]">
                {edisiBulan.length}
              </span>
            )}
          </div>

          {edisiBulan.length === 0 ? (
            <p className="text-sm text-gray-500">{teks.kosongBulan}</p>
          ) : (
            <ul className="flex flex-col gap-1.5">
              {edisiBulan.map(({ e, dari, sampai, n }) => {
                const aktifFilter = akronimFilter === e.akronim;
                return (
                  <li key={`${e.akronim}${e.tahun}`}>
                    <button
                      type="button"
                      onClick={() => {
                        setPilih(dari);
                        setAkronimFilter((prev) => (prev === e.akronim ? null : e.akronim));
                      }}
                      className={`flex w-full items-center gap-3 rounded-2xl border p-2 text-left transition-all cursor-pointer ${
                        aktifFilter
                          ? "border-[#39bcbe] bg-[#eefafa]/70 shadow-xs"
                          : "border-transparent hover:border-[#e6ddf5] hover:bg-[#f7f4fc]"
                      }`}
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white p-1 ring-1 ring-[#ece7f5] shadow-2xs">
                        {e.logo ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={`${e.logo}${e.logo.includes("?") ? "&" : "?"}w=64`}
                            alt=""
                            className="h-full w-full object-contain"
                            loading="lazy"
                          />
                        ) : (
                          <span className="text-[10px] font-bold text-[#66449b]">
                            {e.akronim.slice(0, 4)}
                          </span>
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13.5px] font-bold text-gray-900">
                          {e.akronim} {e.tahun}
                        </p>
                        <p className="text-[11px] text-gray-500">{jumlah(n)}</p>
                      </div>
                      <span className="tabular-nums shrink-0 rounded-full bg-[#f6f3fc] px-2.5 py-1 text-[11px] font-semibold text-[#66449b]">
                        {rentang(dari, sampai)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
