import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import KalenderInteraktif, { type EntriKalender } from "@/components/kalender/KalenderInteraktif";
import { ambilKalender, bacaBulan, geserBulan, kisiBulan, kunciBulan } from "@/lib/kalender";

export const revalidate = 900;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  return {
    title: isEn ? "Olympiad Calendar" : "Kalender Olimpiade",
    description: isEn
      ? "Schedule of IYORA olympiads: registration deadlines, opening ceremonies, exam rounds and awarding."
      : "Jadwal olimpiade IYORA: batas pendaftaran, pembukaan, babak ujian, hingga penganugerahan.",
  };
}

const HARI = {
  id: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"],
  en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
};

/**
 * Kalender olimpiade (2026-11-17) — pola kalender situs IYSA: kisi bulan +
 * panel hari terpilih + ringkasan ajang bulan ini, `?bulan=YYYY-MM`.
 */
export default async function KalenderPage({
  params, searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ bulan?: string }>;
}) {
  const { locale: loc } = await params;
  const locale = loc === "en" ? "en" : "id";
  const isEn = locale === "en";
  const { tahun, bulan } = bacaBulan((await searchParams).bulan);
  const kunci = kunciBulan(tahun, bulan);
  const akhir = `${kunci}-${String(new Date(Date.UTC(tahun, bulan, 0)).getUTCDate()).padStart(2, "0")}`;
  const data = await ambilKalender(`${kunci}-01`, akhir, locale);

  const entri: EntriKalender[] = (data ?? [])
    .flatMap((e) => e.agenda.map((a) => ({
      tanggal: a.tanggal,
      judul: a.judul,
      jenis: a.jenis,
      jalur: a.jalur,
      lokasi: a.lokasi,
      jam: a.jam_mulai ? `${a.jam_mulai}${a.jam_selesai ? `–${a.jam_selesai}` : ""}` : "",
      akronim: e.akronim,
      tahun: e.tahun,
      logo: e.logo,
      situs: e.situs,
    })))
    .sort((a, b) => a.tanggal.localeCompare(b.tanggal) || a.akronim.localeCompare(b.akronim));

  const hariIni = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });
  const kini = bacaBulan(undefined);
  const sebelum = geserBulan(tahun, bulan, -1);
  const sesudah = geserBulan(tahun, bulan, 1);
  const judulBulan = new Date(Date.UTC(tahun, bulan - 1, 1)).toLocaleDateString(isEn ? "en-GB" : "id-ID", { month: "long", year: "numeric", timeZone: "UTC" });
  const tautan = (t: number, b: number) => `/${locale}/calendar?bulan=${kunciBulan(t, b)}`;
  const tombol = "grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white transition-all hover:bg-white hover:text-primary active:scale-95";

  const jumlahOlimpiade = new Set(entri.map((e) => `${e.akronim}-${e.tahun}`)).size;
  const jumlahPenting = entri.filter((e) => e.jenis === "penting").length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f6f3fc] via-[#fbfafe] to-white">
      <section className="gradient-hero relative overflow-hidden px-6 pb-16 pt-28 md:pb-20 md:pt-32 text-white">
        {/* Decorative ambient glow & floating circles */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl animate-balloon-1" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-teal-light/20 blur-3xl animate-balloon-2" />
        <div className="pointer-events-none absolute top-14 right-16 h-36 w-36 rounded-full bg-white/[0.06] animate-balloon-3" />

        <div className="relative mx-auto max-w-6xl">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md shadow-sm">
                <Sparkles size={13} className="text-amber-300" />
                <span>{isEn ? "Official Schedule" : "Jadwal Resmi IYORA"}</span>
              </span>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl drop-shadow-sm">
                {isEn ? "Olympiad Calendar" : "Kalender Olimpiade"}
              </h1>
              <p className="mt-3 max-w-2xl text-base text-white/85 leading-relaxed">
                {isEn
                  ? "Registration deadlines, opening ceremonies, exam rounds and awarding of every IYORA olympiad."
                  : "Batas pendaftaran, pembukaan, babak ujian, hingga penganugerahan setiap olimpiade IYORA."}
              </p>

              {/* Quick month summary pills */}
              {data !== null && (
                <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/12 px-3 py-1.5 backdrop-blur-md">
                    <CalendarDays size={13} className="text-teal-light" />
                    <span>{jumlahOlimpiade} {isEn ? "Olympiads" : "Olimpiade"}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/12 px-3 py-1.5 backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-[#39bcbe]" />
                    <span>{entri.length} {isEn ? "Total Agenda" : "Total Agenda"}</span>
                  </span>
                  {jumlahPenting > 0 && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-400/15 px-3 py-1.5 text-amber-100 backdrop-blur-md">
                      <span className="h-2 w-2 rounded-full bg-[#fb9722]" />
                      <span>{jumlahPenting} {isEn ? "Key Dates" : "Tanggal Penting"}</span>
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Floating Month Navigator Pill */}
            <div className="flex flex-wrap items-center gap-2 self-start lg:self-end rounded-full border border-white/25 bg-white/14 p-1.5 shadow-xl shadow-black/15 backdrop-blur-xl">
              <Link href={tautan(sebelum.tahun, sebelum.bulan)} scroll={false} className={tombol} aria-label={isEn ? "Previous month" : "Bulan sebelumnya"}>
                <ChevronLeft size={18} />
              </Link>
              <p className="min-w-[10.5rem] px-2 text-center text-base sm:text-lg font-bold capitalize tracking-tight">
                {judulBulan}
              </p>
              <Link href={tautan(sesudah.tahun, sesudah.bulan)} scroll={false} className={tombol} aria-label={isEn ? "Next month" : "Bulan berikutnya"}>
                <ChevronRight size={18} />
              </Link>
              {(kini.tahun !== tahun || kini.bulan !== bulan) && (
                <Link
                  href={tautan(kini.tahun, kini.bulan)}
                  scroll={false}
                  className="ml-1 rounded-full bg-white px-4 py-2 text-xs font-bold text-primary shadow-md transition-transform hover:-translate-y-0.5"
                >
                  {isEn ? "Today" : "Hari ini"}
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-8 max-w-6xl px-4 sm:px-6 pb-16">
        {data === null ? (
          <div className="rounded-3xl border border-[#ece7f5] bg-white p-12 text-center shadow-lg shadow-primary/5">
            <p className="text-gray-500">
              {isEn ? "The calendar could not be loaded. Please try again shortly." : "Kalender belum dapat dimuat. Silakan coba beberapa saat lagi."}
            </p>
          </div>
        ) : (
          <KalenderInteraktif
            key={kunci}
            kisi={kisiBulan(tahun, bulan)}
            entri={entri}
            hariIni={hariIni}
            locale={locale}
            teks={isEn ? {
              hari: HARI.en, kosongHari: "No olympiad agenda on this date.", kosongBulan: "No olympiad agenda this month.",
              eventBulanIni: "Olympiads this month", agendaSatu: "# agenda", agendaBanyak: "# agenda items", lagi: "more",
              penting: "Deadline", kegiatan: "Activity", daring: "Online", luring: "Offline", situsResmi: "Official website",
              legendaKegiatan: "Activity", legendaPenting: "Important date",
            } : {
              hari: HARI.id, kosongHari: "Tidak ada agenda olimpiade pada tanggal ini.", kosongBulan: "Tidak ada agenda olimpiade bulan ini.",
              eventBulanIni: "Olimpiade bulan ini", agendaSatu: "# agenda", agendaBanyak: "# agenda", lagi: "lagi",
              penting: "Tanggal penting", kegiatan: "Kegiatan", daring: "Daring", luring: "Luring", situsResmi: "Situs resmi",
              legendaKegiatan: "Kegiatan", legendaPenting: "Tanggal penting",
            }}
          />
        )}
      </section>
    </div>
  );
}
