import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Globe2 } from "lucide-react";
import { fetchWinnersData } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const COUNTRY_NAME_TO_CODE: Record<string, string> = {
  indonesia: "id",
  thailand: "th",
  uzbekistan: "uz",
  kazakhstan: "kz",
  india: "in",
  malaysia: "my",
  singapore: "sg",
  philippines: "ph",
  vietnam: "vn",
  japan: "jp",
  "south korea": "kr",
  korea: "kr",
  china: "cn",
  taiwan: "tw",
  hongkong: "hk",
  "hong kong": "hk",
  turkey: "tr",
  turkiye: "tr",
  egypt: "eg",
  mexico: "mx",
  brazil: "br",
  "united states": "us",
  usa: "us",
  "united kingdom": "gb",
  uk: "gb",
};

function resolveCountryCode(countryName: string, rawCode?: string): string | null {
  const byName = COUNTRY_NAME_TO_CODE[countryName.trim().toLowerCase()];
  if (byName) return byName;
  const cleaned = (rawCode || "").trim().toLowerCase();
  if (cleaned.length === 2) return cleaned;
  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  return {
    title: isEn ? "Participating Countries | IYORA" : "Negara Peserta | IYORA",
    description: isEn
      ? "Countries represented by official winners and medalists across IYORA Science Olympiads."
      : "Daftar negara asal peserta dan peraih medali resmi olimpiade sains IYORA.",
  };
}

export default async function ParticipatingCountriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";
  const winners = await fetchWinnersData();

  interface CountrySummary {
    name: string;
    code: string | null;
    winnersCount: number;
    medalsCount: number;
    competitions: Set<string>;
  }

  const map = new Map<string, CountrySummary>();

  for (const w of winners) {
    const rawName = (w.country || w.countryCode || "").trim();
    if (!rawName) continue;
    const key = rawName.toLowerCase();
    const existing = map.get(key) ?? {
      name: rawName,
      code: resolveCountryCode(rawName, w.countryCode),
      winnersCount: 0,
      medalsCount: 0,
      competitions: new Set<string>(),
    };

    if (!existing.code) {
      existing.code = resolveCountryCode(rawName, w.countryCode);
    }
    existing.winnersCount += 1;
    if (/gold|silver|bronze|emas|perak|perunggu/i.test(w.medal || "")) {
      existing.medalsCount += 1;
    }
    if (w.competition) {
      existing.competitions.add(w.competition);
    }
    map.set(key, existing);
  }

  const countries = [...map.values()].sort(
    (a, b) => b.winnersCount - a.winnersCount || a.name.localeCompare(b.name)
  );

  return (
    <>
      <section className="gradient-hero pt-32 pb-20 text-white px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <Link
              href={`/${locale}`}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-bold text-white backdrop-blur-md transition-colors"
            >
              <ArrowLeft size={14} />
              <span>{isEn ? "Back to Home" : "Kembali ke Beranda"}</span>
            </Link>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-md">
            <Globe2 size={14} />
            <span>
              {countries.length}{" "}
              {isEn ? "Participating Countries" : "Negara Peserta"}
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
            {isEn ? "Participating Countries" : "Negara Peserta"}
          </h1>
          <p className="text-base md:text-xl max-w-2xl mx-auto opacity-90 leading-relaxed">
            {isEn
              ? "Nations represented by official medalists and winners across IYORA Science Olympiad competitions."
              : "Negara-negara asal para peraih medali dan pemenang resmi dalam rangkaian kompetisi olimpiade sains IYORA."}
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 px-6 bg-[#f8f7fc] min-h-[50vh]">
        <div className="max-w-6xl mx-auto">
          {countries.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {countries.map((c) => {
                const compList = [...c.competitions].sort();
                return (
                  <div
                    key={c.name}
                    className="group relative bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-sm hover:shadow-xl hover:shadow-primary/15 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {/* Compact Flag Header with Scrim & Country Title */}
                      <div className="relative w-full h-32 sm:h-36 bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
                        {c.code ? (
                          <img
                            src={`https://flagcdn.com/w640/${c.code}.png`}
                            alt={`${c.name} flag`}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/15 to-teal-500/15">
                            <Globe2 className="w-10 h-10 text-primary/40" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />

                        {c.code && (
                          <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-[10px] font-black uppercase tracking-wider shadow-sm">
                            {c.code}
                          </span>
                        )}

                        <div className="absolute bottom-2.5 left-4 right-4">
                          <h2 className="text-lg font-black text-white tracking-tight drop-shadow-sm leading-tight">
                            {c.name}
                          </h2>
                        </div>
                      </div>

                      {/* Olympiads Participated */}
                      {compList.length > 0 && (
                        <div className="p-4 pb-2">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                              {isEn ? "Olympiads" : "Olimpiade"}
                            </span>
                            <span className="text-[10px] font-extrabold text-primary bg-primary/10 px-1.5 py-0.5 rounded-md">
                              {compList.length}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {compList.map((comp) => (
                              <span
                                key={comp}
                                className="inline-flex items-center gap-1 text-[10px] font-extrabold text-primary bg-gradient-to-r from-primary/8 to-teal-500/10 border border-primary/20 px-2 py-0.5 rounded-full group-hover:border-primary/35 transition-colors"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                                {comp}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="p-4 pt-3">
                      <Link
                        href={`/${locale}/winners`}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-gradient-to-r from-primary to-purple-700 hover:opacity-95 text-white text-[11px] font-extrabold shadow-sm shadow-primary/20 transition-all"
                      >
                        <span>
                          {isEn ? "View Winners List" : "Lihat Daftar Pemenang"}
                        </span>
                        <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 p-8 max-w-md mx-auto">
              <Globe2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h2 className="font-bold text-gray-700">
                {isEn
                  ? "No Country Data Available"
                  : "Belum Ada Data Negara"}
              </h2>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
