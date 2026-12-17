/**
 * Press release olimpiade dari dashboard (2026-12-17), dikelompokkan per tahun.
 *
 * Sumber per ajang: `list_of_winners` (dokumen berjenis press_release, SEMUA
 * edisi termasuk Batch) dan `publikasi` edisi 2026+ (kanal pressRelease).
 * Satu berkas sering dipakai beberapa ajang, jadi berkas yang sama pada tahun
 * yang sama menjadi satu kartu yang menyebut semua ajangnya.
 */

const API = (process.env.IYSA_PUBLIC_API || "https://api-dashboard.iysa.or.id/api/public/v1").replace(/\/$/, "");
const SEGAR = 900;
/** Dokumentasi & Publikasi di dashboard baru dipakai mulai edisi tahun ini. */
const TAHUN_PUBLIKASI = 2026;

export interface PressReleaseDokumen {
  id: string;
  tahun: string;
  ajang: string[];
  namaAjang: string[];
  batch: string | null;
  cover: string | null;
  baca: string;
  unduh: string;
}

type Mentah = { akronim: string; nama: string; tahun: string; url: string; gambar: string | null };
type Seksi = { key: string; isi?: unknown };

async function ambil<T>(jalur: string): Promise<T | null> {
  try {
    const r = await fetch(`${API}/${jalur}`, { next: { revalidate: SEGAR }, signal: AbortSignal.timeout(10000) });
    if (!r.ok) return null;
    return ((await r.json()) as { data?: T }).data ?? null;
  } catch {
    return null;
  }
}

const seksi = <T,>(d: { sections?: Seksi[] } | null, key: string): T[] => {
  const isi = d?.sections?.find((s) => s.key === key)?.isi;
  return Array.isArray(isi) ? (isi as T[]) : [];
};

/** Alamat baca, unduh, dan sampul dari tautan Drive, Google Docs, atau PDF langsung. */
export function uraiTautan(url: string): { kunci: string; baca: string; unduh: string; cover: string | null } {
  const dok = url.match(/docs\.google\.com\/document\/d\/([\w-]+)/);
  if (dok) {
    const id = dok[1];
    return {
      kunci: id,
      baca: `https://docs.google.com/document/d/${id}/preview`,
      unduh: `https://docs.google.com/document/d/${id}/export?format=pdf`,
      cover: `https://drive.google.com/thumbnail?id=${id}&sz=w800`,
    };
  }
  const drive = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:.*&)?id=)([\w-]+)/);
  if (drive) {
    const id = drive[1];
    return {
      kunci: id,
      baca: `https://drive.google.com/file/d/${id}/view`,
      unduh: `https://drive.google.com/uc?export=download&id=${id}`,
      cover: `https://drive.google.com/thumbnail?id=${id}&sz=w800`,
    };
  }
  /* Unggahan IYORA lama: berkas yang sama diunggah per ajang dengan awalan waktu. */
  const nama = decodeURIComponent(url.split(/[?#]/)[0].split("/").pop() || url);
  const tanpaWaktu = nama.replace(/^\d{10,}-/, "");
  return { kunci: tanpaWaktu === nama ? url : tanpaWaktu.toLowerCase(), baca: url, unduh: url, cover: null };
}

/** Pasangan bidang berdampingan, internasional dulu: IYCO, NYCO, IYMO, NYMO. */
const urutAjang = (a: string, b: string) => a.slice(1).localeCompare(b.slice(1)) || a.localeCompare(b);

export function kelompokkanPressRelease(daftar: Mentah[]): PressReleaseDokumen[] {
  const peta = new Map<string, { tahun: string; kunci: string; isi: Mentah[]; gambar: string | null }>();
  for (const m of daftar) {
    const { kunci } = uraiTautan(m.url);
    const k = `${m.tahun}|${kunci}`;
    const ada = peta.get(k) ?? { tahun: m.tahun, kunci, isi: [], gambar: null };
    if (!ada.isi.some((x) => x.akronim === m.akronim)) ada.isi.push(m);
    ada.gambar ??= m.gambar;
    peta.set(k, ada);
  }
  return [...peta.values()]
    .map(({ tahun, kunci, isi, gambar }) => {
      const urut = [...isi].sort((a, b) => urutAjang(a.akronim, b.akronim));
      const t = uraiTautan(urut[0].url);
      const batch = new Set(urut.map((x) => x.nama.match(/batch\s*(\d+)/i)?.[1] ?? ""));
      return {
        id: `${tahun}-${kunci}`,
        tahun,
        ajang: urut.map((x) => x.akronim),
        namaAjang: urut.map((x) => x.nama.replace(/\s+(19|20)\d{2}(\s*batch\s*\d+)?$/i, "").trim()),
        batch: batch.size === 1 ? [...batch][0] || null : null,
        cover: gambar ?? t.cover,
        baca: t.baca,
        unduh: t.unduh,
      };
    })
    .sort((a, b) =>
      b.tahun.localeCompare(a.tahun) ||
      urutAjang(a.ajang[0], b.ajang[0]) ||
      (b.batch ?? "").localeCompare(a.batch ?? ""));
}

export async function ambilPressRelease(): Promise<PressReleaseDokumen[]> {
  const seri = (await ambil<{ seri: Array<{ akronim: string; jenis: string }> }>("_seri"))?.seri ?? [];
  const per = await Promise.all(
    seri.filter((s) => s.jenis === "olympiad").map(async ({ akronim }) => {
      const a = encodeURIComponent(akronim);
      const [pemenang, edisi] = await Promise.all([
        ambil<{ sections: Seksi[] }>(`${a}?sections=list_of_winners`),
        ambil<{ edisi: Array<{ tahun: string; nama: string; slug: string }> }>(`${a}/edisi`),
      ]);
      const hasil: Mentah[] = [];
      type Dok = { type: string; url: string | null; published?: boolean };
      for (const e of seksi<{ year: string; name: string; documents?: Dok[] }>(pemenang, "list_of_winners")) {
        for (const d of e.documents ?? []) {
          if (d.type !== "press_release" || !d.url || d.published === false) continue;
          hasil.push({ akronim, nama: e.name, tahun: String(e.year), url: d.url, gambar: null });
        }
      }
      const tahunIni = new Date().getFullYear();
      const baru = (edisi?.edisi ?? []).filter((e) => Number(e.tahun) >= TAHUN_PUBLIKASI && Number(e.tahun) <= tahunIni);
      await Promise.all(baru.map(async (e) => {
        const d = await ambil<{ sections: Seksi[] }>(`${a}?edisi=${encodeURIComponent(e.slug)}&sections=publikasi`);
        type Kanal = { jenis: string; isi?: Array<{ link?: string | null; gambar?: string | null }> };
        for (const p of seksi<Kanal>(d, "publikasi").find((k) => k.jenis === "pressRelease")?.isi ?? []) {
          if (p.link) hasil.push({ akronim, nama: e.nama, tahun: String(e.tahun), url: p.link, gambar: p.gambar || null });
        }
      }));
      return hasil;
    }),
  );
  return kelompokkanPressRelease(per.flat());
}
