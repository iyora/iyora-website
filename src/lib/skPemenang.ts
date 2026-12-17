/**
 * Daftar SK pemenang olimpiade dari API publik dashboard (2026-12-17).
 *
 * Sumber utama `sk_pemenang_seri`: SEMUA edisi satu ajang (Penomoran Surat di
 * dashboard), satu baris per berkas. Sebelumnya situs membaca `sk_pemenang` +
 * `results.documents`, yang hanya memuat edisi berjalan dan berisi SK yang sama
 * dua kali; WSO 2026 dan semua edisi lama tidak pernah tampil.
 *
 * Dokumen hasil (`results.documents`) hanya melengkapi: diambil bila bernomor SK
 * asli dan nomornya belum ada di daftar utama.
 */
import { getAnnouncementMode, type WinnerAnnouncementDoc } from "@/data/dummyWinners";

type SkBerkas = { title?: string | null; number?: string | null; date?: string | null; url?: string | null };
type SkEdisi = { year?: string | number; edition?: string; name?: string; documents?: SkBerkas[] };
type DokumenHasil = { type?: string; title?: string | null; url?: string | null; date?: string | null; sk_number?: string | null };

export interface BahanSk {
  akronim: string;
  nama: string;
  kategori: string;
  /** Tahun edisi yang sedang aktif di dashboard. */
  tahunAktif: string;
  seri?: SkEdisi[] | null;
  dokumenHasil?: DokumenHasil[] | null;
  jumlahTim: number;
  jumlahMedali: number;
}

const ISTILAH_EN: Array<[RegExp, string]> = [
  [/^Penetapan Pemenang\b/i, "Decree of Winners"],
  [/^Surat Keputusan \(SK\) Pemenang\b/i, "Decree of Winners"],
  [/^SK Pemenang Best Score\b/i, "Best Score Decree"],
  [/^SK Pemenang\b/i, "Decree of Winners"],
  [/^(Daftar|Data) Pemenang\b/i, "List of Winners"],
  [/^List of Winner\b/i, "List of Winners"],
  [/\bJalur Daring\b/i, "(Online)"],
  [/\bJalur Luring\b/i, "(Offline)"],
  [/\bDaring\b/i, "Online"],
  [/\bLuring\b/i, "Offline"],
  [/\bUniversitas\b/i, "University"],
  [/\bSMA\b/, "Senior High School"],
  [/\bSMP\b/, "Junior High School"],
];

const keInggris = (judul: string) => ISTILAH_EN.reduce((t, [pola, ganti]) => t.replace(pola, ganti), judul);

/** "SK/NYMO/2026" adalah nomor pengganti buatan API, bukan nomor surat. */
const nomorAsli = (nomor?: string | null) => (nomor && !/^SK\/[A-Z0-9]+\/\d{4}$/i.test(nomor) ? nomor.trim() : "");

const berTahun = (judul: string, tahun: string) => (/\b20\d{2}\b/.test(judul) ? judul : `${judul} ${tahun}`);

export function susunSkPemenang(b: BahanSk): WinnerAnnouncementDoc[] {
  const hasil: WinnerAnnouncementDoc[] = [];
  const url = new Set<string>();
  const nomor = new Set<string>();

  const tambah = (d: SkBerkas, tahun: string, gelombang: string) => {
    if (!d.url || !/^https?:\/\//.test(d.url) || url.has(d.url)) return;
    url.add(d.url);
    const no = nomorAsli(d.number);
    if (no) nomor.add(no);
    const judul = berTahun((d.title || `SK Pemenang ${b.akronim}`).trim(), tahun);
    hasil.push({
      id: `sk-${b.akronim}-${tahun}-${hasil.length}`,
      competition: b.akronim,
      competitionFullName: b.nama,
      title: judul,
      title_en: keInggris(judul),
      edition: `Season ${tahun}${gelombang ? ` · Batch ${gelombang}` : ""}`,
      publishDate: String(d.date || "").slice(0, 10),
      skNumber: no,
      downloadUrl: d.url,
      totalParticipants: 0,
      totalMedals: 0,
      badge: tahun === b.tahunAktif ? "Terbaru" : "Resmi",
      category: b.kategori,
      mode: getAnnouncementMode({ title: judul }),
    });
  };

  for (const e of b.seri ?? []) {
    const gelombang = /-batch-(\d+)$/.exec(e.edition ?? "")?.[1] ?? "";
    for (const d of e.documents ?? []) tambah(d, String(e.year ?? b.tahunAktif), gelombang);
  }

  for (const d of b.dokumenHasil ?? []) {
    if (d.type !== "sk" && d.type !== "winner_list") continue;
    // Judul daftar pemenang berbentuk "<nomor SK> — <judul>".
    const [depan, ...sisa] = (d.title ?? "").split("—").map((x) => x.trim());
    // Nomor pada baris "sk" dengan berkas yang sama menang atas nomor di judul.
    const resmi = (b.dokumenHasil ?? []).find((x) => x.type === "sk" && x.url === d.url);
    const no = nomorAsli(d.sk_number) || nomorAsli(resmi?.sk_number) || (sisa.length ? depan : "");
    if (!no || nomor.has(no)) continue;
    // Judul tipe "sk" seragam ("Decree of Winners … Edition 1"), pakai judul pasangannya bila ada.
    const pasangan = (b.dokumenHasil ?? []).find((x) => x.type === "winner_list" && x.url === d.url && x.title?.includes("—"));
    const judul = pasangan?.title?.split("—").slice(1).join("—").trim() || sisa.join(" — ") || d.title;
    tambah({ title: judul, number: no, date: d.date, url: d.url }, b.tahunAktif, "");
  }

  // Jumlah tim dan medali milik edisi aktif, cukup sekali supaya totalnya tidak berlipat.
  const aktif = hasil.find((x) => x.edition.startsWith(`Season ${b.tahunAktif}`));
  if (aktif) {
    aktif.totalParticipants = b.jumlahTim;
    aktif.totalMedals = b.jumlahMedali;
  }
  return hasil;
}
