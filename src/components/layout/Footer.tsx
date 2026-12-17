"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import {
  ArrowUpRight,
  BadgeCheck,
  Calendar,
  LayoutDashboard,
  Mail,
  Sparkles,
} from "lucide-react";

/* Tautan ke situs tiap ajang — juga sinyal SEO: nama ajang sebagai teks
   tautan dari situs induk (2026-11-10). */
const COMPETITIONS = [
  { name: "NSO", url: "https://nso.iyora.or.id", full: "National Science Olympiad" },
  { name: "NSMO", url: "https://nsmo.iyora.or.id", full: "National Science Math Olympiad" },
  { name: "WSO", url: "https://wso.iyora.or.id", full: "World Science Olympiad" },
  { name: "TISO", url: "https://tiso.iyora.or.id", full: "Thailand International Science Olympiad" },
  { name: "NYBO", url: "https://nybo.iyora.or.id" },
  { name: "IYBO", url: "https://iybo.iyora.or.id" },
  { name: "NYPO", url: "https://nypo.iyora.or.id" },
  { name: "IYPO", url: "https://iypo.iyora.or.id" },
  { name: "NYCO", url: "https://nyco.iyora.or.id" },
  { name: "IYCO", url: "https://iyco.iyora.or.id" },
  { name: "NYMO", url: "https://nymo.iyora.or.id" },
  { name: "IYMO", url: "https://iymo.iyora.or.id" },
  { name: "IYGO", url: "https://iygo.iyora.or.id" },
  { name: "IYEO", url: "https://iyeo.iyora.or.id" },
  { name: "OS2MN", url: "https://os2mn.iyora.or.id" },
];

const YOUTUBE_URL = "https://www.youtube.com/@iyoraolympiad?si=8svhUizyVsl6ptvc";
const INSTAGRAM_URL = "https://www.instagram.com/iyora.official";

export default function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();
  const isEn = locale === "en";

  const href = (path: string) => `/${locale}${path}`;

  const aboutLinks = [
    { path: "/about", label: t("about") },
    { path: "/about#vision", label: t("vision") },
    { path: "/team", label: t("team") },
    { path: "/partners", label: t("partners_label") },
    { path: "/winners", label: t("winners_label") },
    { path: "/kurasi", label: t("kurasi_label") },
    { path: "/sk", label: t("sk_label") },
    { path: "/newsletter", label: t("newsletter_label") },
    { path: "/faq", label: "FAQ" },
  ];

  return (
    <footer className="relative z-20 mt-8 md:mt-12 text-white">
      <div className="gradient-hero relative overflow-hidden rounded-t-[3rem] sm:rounded-t-[4.25rem] md:rounded-t-[5.5rem] border-t border-white/25 shadow-[0_-12px_36px_-10px_rgba(32,16,66,0.28)]">

        {/* Batik Kawung + Abstract Geometric Texture */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
          style={{
            maskImage: "radial-gradient(ellipse 90% 85% at 50% 50%, rgba(0,0,0,0.45) 0%, rgba(0,0,0,1) 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 90% 85% at 50% 50%, rgba(0,0,0,0.45) 0%, rgba(0,0,0,1) 100%)",
          }}
        >
          <defs>
            <pattern id="iyora-batik-kawung" width="80" height="80" patternUnits="userSpaceOnUse">
              {/* Interlocking Kawung circles */}
              <circle cx="0" cy="0" r="40" fill="none" stroke="#ffffff" strokeWidth="0.9" strokeOpacity="0.45" />
              <circle cx="80" cy="0" r="40" fill="none" stroke="#ffffff" strokeWidth="0.9" strokeOpacity="0.45" />
              <circle cx="0" cy="80" r="40" fill="none" stroke="#ffffff" strokeWidth="0.9" strokeOpacity="0.45" />
              <circle cx="80" cy="80" r="40" fill="none" stroke="#ffffff" strokeWidth="0.9" strokeOpacity="0.45" />
              <circle cx="40" cy="40" r="40" fill="none" stroke="#99f6e4" strokeWidth="0.9" strokeOpacity="0.45" />

              {/* Inner Ceplok / Kawung petal accents */}
              <circle cx="20" cy="20" r="2.2" fill="#fde68a" fillOpacity="0.55" />
              <circle cx="60" cy="20" r="2.2" fill="#fde68a" fillOpacity="0.55" />
              <circle cx="20" cy="60" r="2.2" fill="#fde68a" fillOpacity="0.55" />
              <circle cx="60" cy="60" r="2.2" fill="#fde68a" fillOpacity="0.55" />

              {/* Center & corner diamond nodes */}
              <path d="M40 35 L45 40 L40 45 L35 40 Z" fill="#ffffff" fillOpacity="0.45" />
              <circle cx="40" cy="40" r="1.4" fill="#ffffff" fillOpacity="0.7" />
              <circle cx="0" cy="0" r="2" fill="#ffffff" fillOpacity="0.45" />
              <circle cx="80" cy="0" r="2" fill="#ffffff" fillOpacity="0.45" />
              <circle cx="0" cy="80" r="2" fill="#ffffff" fillOpacity="0.45" />
              <circle cx="80" cy="80" r="2" fill="#ffffff" fillOpacity="0.45" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#iyora-batik-kawung)" />
        </svg>

        {/* Abstract flowing orbital lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 420"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.22]"
        >
          <defs>
            <linearGradient id="iyoraFooterAbstract1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="iyoraFooterAbstract2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fde68a" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-80 340 C 180 180, 420 420, 720 230 C 940 90, 1110 180, 1280 70"
            fill="none"
            stroke="url(#iyoraFooterAbstract1)"
            strokeWidth="1.5"
          />
          <path
            d="M-40 390 C 240 240, 490 450, 780 270 C 990 140, 1130 220, 1290 120"
            fill="none"
            stroke="url(#iyoraFooterAbstract2)"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />
        </svg>

        {/* Subtle ambient depth overlay matching Navbar glass tone */}
        <div className="pointer-events-none absolute inset-0 bg-black/10" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16 md:pt-18 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-12">
            {/* Column 1: Brand + Social + Quick Portal */}
            <div className="sm:col-span-2 lg:col-span-4 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src="https://res.cloudinary.com/dvcufsiy1/image/upload/v1782429397/IYORA_BRAND_GUIDELINE_a6kwif.png"
                  alt="IYORA"
                  width={140}
                  height={42}
                  className="object-contain h-10 w-auto brightness-0 invert"
                />
                <span className="inline-flex items-center gap-1 rounded-full border border-white/30 bg-white/18 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                  <BadgeCheck size={12} className="text-teal-200" />
                  Official
                </span>
              </div>

              <p className="text-sm text-white/85 leading-relaxed max-w-sm">
                {t("tagline")}
              </p>

              {/* Social icon buttons */}
              <div className="flex items-center gap-2.5 mt-5">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full border border-white/30 bg-white/14 hover:bg-white/25 hover:-translate-y-0.5 flex items-center justify-center transition-all backdrop-blur-sm"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
                <a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-full border border-white/30 bg-white/14 hover:bg-white/25 hover:-translate-y-0.5 flex items-center justify-center transition-all backdrop-blur-sm"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full border border-white/30 bg-white/14 hover:bg-white/25 hover:-translate-y-0.5 flex items-center justify-center transition-all backdrop-blur-sm"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
              </div>

              {/* Quick Participant Portal Card matching floating Navbar glass */}
              <div className="mt-6 rounded-2xl border border-white/25 bg-white/14 p-4 backdrop-blur-xl shadow-lg shadow-black/15 max-w-sm">
                <p className="text-[11px] font-bold uppercase tracking-wider text-white mb-1.5 flex items-center gap-1.5">
                  <Sparkles size={12} className="text-amber-300" />
                  {isEn ? "Participant Portal" : "Portal Peserta"}
                </p>
                <p className="text-xs text-white/80 leading-relaxed mb-3">
                  {isEn
                    ? "Access registration, schedules, and certificates directly."
                    : "Akses pendaftaran, jadwal ujian, dan sertifikat secara langsung."}
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="https://dashboard.iyora.or.id/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-primary shadow-md shadow-black/15 hover:bg-white/95 hover:-translate-y-0.5 transition-all"
                  >
                    <LayoutDashboard size={12} />
                    Dashboard
                  </a>
                  <Link
                    href={href("/calendar")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-white/14 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/25 transition-all"
                  >
                    <Calendar size={12} />
                    {isEn ? "Calendar" : "Kalender"}
                  </Link>
                </div>
              </div>
            </div>

            {/* Column 2: Competitions Pill Grid */}
            <div className="lg:col-span-3">
              <h3 className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-widest mb-4">
                <span className="h-2 w-2 rounded-full bg-white" />
                {t("competitions")}
              </h3>
              <ul className="flex flex-wrap gap-1.5">
                {COMPETITIONS.map((c) => (
                  <li key={c.name}>
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener"
                      title={"full" in c && c.full ? `${c.full} (${c.name})` : c.name}
                      className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/14 px-3 py-1 text-xs font-semibold text-white/95 hover:border-white/50 hover:bg-white/25 transition-all backdrop-blur-sm"
                    >
                      <span>{c.name}</span>
                      <ArrowUpRight size={11} className="opacity-70" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: About Us */}
            <div className="lg:col-span-2">
              <h3 className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-widest mb-4">
                <span className="h-2 w-2 rounded-full bg-teal-200" />
                {t("about_us")}
              </h3>
              <ul className="flex flex-col gap-2">
                {aboutLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={href(item.path)}
                      className="group inline-flex items-center gap-1.5 text-sm text-white/80 hover:text-white transition-colors"
                    >
                      <span className="h-1 w-1 rounded-full bg-white/40 group-hover:bg-white transition-colors" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Follow Us & Contact */}
            <div className="sm:col-span-2 lg:col-span-3">
              <h3 className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-widest mb-4">
                <span className="h-2 w-2 rounded-full bg-amber-300" />
                {t("follow")}
              </h3>

              <ul className="flex flex-col gap-2">
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-white/80 hover:text-white transition-colors"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight size={13} className="text-white/60" />
                  </a>
                </li>
                <li>
                  <a
                    href={YOUTUBE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-white/80 hover:text-white transition-colors"
                  >
                    <span>YouTube</span>
                    <ArrowUpRight size={13} className="text-white/60" />
                  </a>
                </li>
                <li>
                  <Link
                    href={href("/contact")}
                    className="inline-flex items-center gap-1.5 text-sm text-white/80 hover:text-white transition-colors"
                  >
                    <Mail size={13} className="text-white/90" />
                    <span>{isEn ? "Contact Us" : "Hubungi Kami"}</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-white/75 text-center sm:text-left">{t("copyright")}</p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/14 px-3.5 py-1.5 text-xs text-white/90 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-white" />
              <span>{t("born")}</span>
              <span className="text-white/40">·</span>
              <span className="font-bold text-white">iyora.or.id</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
