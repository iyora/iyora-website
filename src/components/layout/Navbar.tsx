"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { Menu, X, ChevronDown, ArrowRight, Info, Users, Mail, Calendar, LayoutDashboard, Trophy, BadgeCheck } from "lucide-react";
import clsx from "clsx";
import type { NewsPreviewData, CompetitionData } from "@/lib/supabase";
import { getValidEventRegistrationUrl } from "@/lib/supabase";

interface OlympiadItem {
  slug?: string;
  name: string;
  emoji: string;
  full: string;
  level: string;
  badgeStyle: string;
  url: string;
  registrationUrl?: string | null;
  status: "open" | "coming_soon" | "closed";
  guidebookUrl?: string | null;
}

function computeOlympiadStatus(openAt: string | null, closeAt: string | null): "open" | "coming_soon" | "closed" {
  if (!openAt || !closeAt) return "coming_soon";
  const now = new Date();
  if (now < new Date(openAt)) return "coming_soon";
  const closeDate = new Date(closeAt);
  if (closeAt.length <= 10) closeDate.setHours(23, 59, 59, 999);
  if (now > closeDate) return "closed";
  return "open";
}

function getOlympiadMeta(slug: string, shortName: string, category: string | null, level: string): { emoji: string; badgeStyle: string } {
  const s = (shortName || slug).toUpperCase();
  const isIntl = level === "international" || s.startsWith("I") || s === "WSO";

  let emoji = "🔬";
  let badgeStyle = isIntl ? "bg-purple-50 text-purple-700 border-purple-200" : "bg-blue-50 text-blue-700 border-blue-200";

  if (s.includes("BO") || category?.toLowerCase().includes("bio")) {
    emoji = "🧬";
    badgeStyle = isIntl ? "bg-purple-50 text-purple-700 border-purple-200" : "bg-blue-50 text-blue-700 border-blue-200";
  } else if (s.includes("PO") || category?.toLowerCase().includes("phys")) {
    emoji = "⚛️";
    badgeStyle = isIntl ? "bg-purple-50 text-purple-700 border-purple-200" : "bg-blue-50 text-blue-700 border-blue-200";
  } else if (s.includes("CO") || category?.toLowerCase().includes("chem")) {
    emoji = "🧪";
    badgeStyle = isIntl ? "bg-purple-50 text-purple-700 border-purple-200" : "bg-blue-50 text-blue-700 border-blue-200";
  } else if (s.includes("MO") || category?.toLowerCase().includes("math")) {
    emoji = "➗";
    badgeStyle = isIntl ? "bg-purple-50 text-purple-700 border-purple-200" : "bg-blue-50 text-blue-700 border-blue-200";
  } else if (s.includes("GO") || category?.toLowerCase().includes("geo")) {
    emoji = "🌍";
    badgeStyle = "bg-teal-50 text-teal-700 border-teal-200";
  } else if (s.includes("EO") || category?.toLowerCase().includes("eco")) {
    emoji = "📊";
    badgeStyle = "bg-indigo-50 text-indigo-700 border-indigo-200";
  } else if (s.includes("ENO") || category?.toLowerCase().includes("env")) {
    emoji = "🌱";
    badgeStyle = "bg-emerald-50 text-emerald-700 border-emerald-200";
  } else if (s.includes("AO") || category?.toLowerCase().includes("astro")) {
    emoji = "🔭";
    badgeStyle = "bg-sky-50 text-sky-700 border-sky-200";
  } else if (s.includes("OS2MN") || category?.toLowerCase().includes("madrasah")) {
    emoji = "🕌";
    badgeStyle = "bg-teal-50 text-teal-700 border-teal-200";
  } else if (s.includes("WSO")) {
    emoji = "🏆";
    badgeStyle = "bg-amber-50 text-amber-700 border-amber-200";
  }

  return { emoji, badgeStyle };
}

const RAW_OLYMPIADS: OlympiadItem[] = [
  // Open Registration
  { name: "NSO", emoji: "🔬", full: "National Science Olympiad", level: "Nasional", badgeStyle: "bg-teal-50 text-teal-700 border-teal-200", url: "https://nso.iyora.or.id", status: computeOlympiadStatus("2026-09-03", "2026-10-16"), guidebookUrl: "https://api-dashboard.iysa.or.id/media/coreapps/iyora/event-media/cf86f6fb-83e8-4fd4-8356-e3ac76936b50/guidebooks/1790573374035-Guidebook-NSO-2026.pdf" },
  { name: "NSMO", emoji: "🔬", full: "National Science and Math Olympiad", level: "Nasional", badgeStyle: "bg-blue-50 text-blue-700 border-blue-200", url: "https://nsmo.iyora.or.id", status: computeOlympiadStatus("2026-09-08", "2026-11-20"), guidebookUrl: "https://api-dashboard.iysa.or.id/media/coreapps/events/guidebooks/nsmo-2026-1794637340172-o.pdf" },
  { name: "WSO", emoji: "🏆", full: "World Science Olympiad", level: "Dunia", badgeStyle: "bg-amber-50 text-amber-700 border-amber-200", url: "https://wso.iyora.or.id", status: computeOlympiadStatus("2026-09-20", "2026-11-20"), guidebookUrl: "https://api-dashboard.iysa.or.id/media/coreapps/events/guidebooks/wso-2026-1794469585996-o.pdf" },
  { name: "TISO", emoji: "🔬", full: "Thailand International Science Olympiad", level: "Internasional", badgeStyle: "bg-purple-50 text-purple-700 border-purple-200", url: "https://tiso.iyora.or.id", status: computeOlympiadStatus("2026-10-02", "2026-12-05"), guidebookUrl: "https://api-dashboard.iysa.or.id/media/coreapps/events/guidebooks/tiso-2027-1795404273206-o.pdf" },

  // Coming Soon
  { name: "GYSO", emoji: "🔬", full: "GLOBAL YOUTH SCIENCE OLYMPIAD", level: "Internasional", badgeStyle: "bg-purple-50 text-purple-700 border-purple-200", url: "https://gyso.iyora.or.id", status: computeOlympiadStatus(null, null), guidebookUrl: "https://api-dashboard.iysa.or.id/media/coreapps/iyora/event-media/80c9f1b9-0b30-439f-9905-981afe8cdaf6/guidebooks/1791256275558-Guidebook-GYSO-2027.pdf" },
  { name: "NYMO", emoji: "➗", full: "National Youth Mathematics Olympiad", level: "Nasional", badgeStyle: "bg-blue-50 text-blue-700 border-blue-200", url: "https://nymo.iyora.or.id", status: computeOlympiadStatus(null, null) },
  { name: "IYMO", emoji: "➗", full: "International Youth Mathematics Olympiad", level: "Internasional", badgeStyle: "bg-purple-50 text-purple-700 border-purple-200", url: "https://iymo.iyora.or.id", status: computeOlympiadStatus(null, null) },
  { name: "NYBO", emoji: "🧬", full: "National Youth Biology Olympiad", level: "Nasional", badgeStyle: "bg-blue-50 text-blue-700 border-blue-200", url: "https://nybo.iyora.or.id", status: computeOlympiadStatus(null, null) },
  { name: "IYBO", emoji: "🧬", full: "International Youth Biology Olympiad", level: "Internasional", badgeStyle: "bg-purple-50 text-purple-700 border-purple-200", url: "https://iybo.iyora.or.id", status: computeOlympiadStatus(null, null) },
  { name: "NYPO", emoji: "⚛️", full: "National Youth Physics Olympiad", level: "Nasional", badgeStyle: "bg-blue-50 text-blue-700 border-blue-200", url: "https://nypo.iyora.or.id", status: computeOlympiadStatus(null, null) },
  { name: "IYPO", emoji: "⚛️", full: "International Youth Physics Olympiad", level: "Internasional", badgeStyle: "bg-purple-50 text-purple-700 border-purple-200", url: "https://iypo.iyora.or.id", status: computeOlympiadStatus(null, null) },
  { name: "NYCO", emoji: "🧪", full: "National Youth Chemistry Olympiad", level: "Nasional", badgeStyle: "bg-blue-50 text-blue-700 border-blue-200", url: "https://nyco.iyora.or.id", status: computeOlympiadStatus(null, null) },
  { name: "IYCO", emoji: "🧪", full: "International Youth Chemistry Olympiad", level: "Internasional", badgeStyle: "bg-purple-50 text-purple-700 border-purple-200", url: "https://iyco.iyora.or.id", status: computeOlympiadStatus(null, null) },
  { name: "OS2MN", emoji: "🕌", full: "Olimpiade Sains Madrasah Nasional", level: "Madrasah", badgeStyle: "bg-teal-50 text-teal-700 border-teal-200", url: "https://os2mn.iyora.or.id", status: computeOlympiadStatus(null, null) },
  { name: "KISO", emoji: "🔬", full: "KOREA INTERNATIONAL SCIENCE OLYMPIAD", level: "Internasional", badgeStyle: "bg-purple-50 text-purple-700 border-purple-200", url: "https://kiso.iyora.or.id", status: computeOlympiadStatus(null, null) },
  { name: "HISO", emoji: "🔬", full: "HANOI INTERNATIONAL SCIENCE OLYMPIAD", level: "Internasional", badgeStyle: "bg-purple-50 text-purple-700 border-purple-200", url: "https://hiso.iyora.or.id", status: computeOlympiadStatus(null, null) },
  { name: "MISO", emoji: "🔬", full: "MANILA INTERNATIONAL SCIENCE OLYMPIAD", level: "Internasional", badgeStyle: "bg-purple-50 text-purple-700 border-purple-200", url: "https://miso.iyora.or.id", status: computeOlympiadStatus(null, null) },
  { name: "MEISO", emoji: "🔬", full: "MEXICO INTERNATIONAL SCIENCE OLYMPIAD", level: "Internasional", badgeStyle: "bg-purple-50 text-purple-700 border-purple-200", url: "https://meiso.iyora.or.id", status: computeOlympiadStatus(null, null) },
  { name: "NMISO", emoji: "🔬", full: "NORTH MACEDONIA INTERNATIONAL SCIENCE OLYMPIAD", level: "Internasional", badgeStyle: "bg-purple-50 text-purple-700 border-purple-200", url: "https://nmiso.iyora.or.id", status: computeOlympiadStatus(null, null) },

  // Closed
  { name: "DMO", emoji: "➗", full: "Diponegoro Mathematics Olympiad", level: "Nasional", badgeStyle: "bg-blue-50 text-blue-700 border-blue-200", url: "https://dmo.iyora.or.id", status: computeOlympiadStatus("2026-06-01", "2026-08-01"), guidebookUrl: "https://api-dashboard.iysa.or.id/media/coreapps/iyora/event-media/63ed6c00-dd94-4bfa-9df8-00285c0335c0/guidebooks/1788772757309-JUKNIS_EVENT_DSCF_2026.pdf" },
  { name: "NYGO", emoji: "🌍", full: "National Youth Geography Olympiad", level: "Nasional", badgeStyle: "bg-teal-50 text-teal-700 border-teal-200", url: "https://nygo.iyora.or.id", status: computeOlympiadStatus("2026-06-30", "2026-08-16"), guidebookUrl: "https://api-dashboard.iysa.or.id/media/coreapps/iyora/event-media/0a2f7235-47dc-4988-8096-b11665778032/guidebooks/1785738982960-GUIDEBOOK_NYGO_2026.pdf" },
  { name: "IYGO", emoji: "🌍", full: "International Youth Geography Olympiad", level: "Internasional", badgeStyle: "bg-teal-50 text-teal-700 border-teal-200", url: "https://iygo.iyora.or.id", status: computeOlympiadStatus("2026-06-30", "2026-08-16"), guidebookUrl: "https://api-dashboard.iysa.or.id/media/coreapps/iyora/event-media/028b2c71-c7d7-4bfa-98f5-0be973bdd2ff/guidebooks/1785738887590-GUIDEBOOK_IYGO_2026__1_.pdf" },
  { name: "NYEO", emoji: "📊", full: "National Youth Economics Olympiad", level: "Nasional", badgeStyle: "bg-indigo-50 text-indigo-700 border-indigo-200", url: "https://nyeo.iyora.or.id", status: computeOlympiadStatus("2026-06-30", "2026-08-16"), guidebookUrl: "https://api-dashboard.iysa.or.id/media/coreapps/iyora/event-media/3c12e84f-ced0-457b-a4cc-7bb06aae1e1e/guidebooks/1787733952986-Guidebook-NYEO-2026.pdf" },
  { name: "IYEO", emoji: "📊", full: "International Youth Economics Olympiad", level: "Internasional", badgeStyle: "bg-indigo-50 text-indigo-700 border-indigo-200", url: "https://iyeo.iyora.or.id", status: computeOlympiadStatus("2026-06-30", "2026-08-19"), guidebookUrl: "https://api-dashboard.iysa.or.id/media/coreapps/iyora/event-media/189299c9-d901-42cc-9650-0464c33e6026/guidebooks/1785116985719-GUIDEBOOK_IYEO_2026.pdf" },
];

const STATUS_PRIORITY = { open: 0, coming_soon: 1, closed: 2 };

export const OLYMPIADS = [...RAW_OLYMPIADS].sort(
  (a, b) => STATUS_PRIORITY[a.status] - STATUS_PRIORITY[b.status]
);


const ABOUT_MENU = [
  { key: "about", href: "/about", icon: Info, labelKey: "about", descKey: "about_desc" },
  { key: "team", href: "/team", icon: Users, labelKey: "team", descKey: "team_desc" },
  { key: "contact", href: "/contact", icon: Mail, labelKey: "contact", descKey: "contact_desc" },
] as const;


interface NavbarProps {
  newsPreview?: NewsPreviewData;
  competitions?: CompetitionData[];
}

export default function Navbar({ newsPreview, competitions }: NavbarProps) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileCompetitionsOpen, setMobileCompetitionsOpen] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);

  // Dynamic competitions list from Supabase or fallback
  const olympiadsList: OlympiadItem[] = (competitions && competitions.length > 0)
    ? competitions.map((c) => {
        const { emoji, badgeStyle } = getOlympiadMeta(c.slug, c.shortName, c.category, c.level);
        return {
          slug: c.slug,
          name: c.shortName,
          emoji,
          full: c.name,
          level: c.level === "national" ? "Nasional" : c.level === "international" ? "Internasional" : c.level === "madrasah" ? "Madrasah" : "Dunia",
          badgeStyle,
          url: c.websiteUrl || `https://${c.slug}.iyora.or.id`,
          registrationUrl: c.registrationUrl,
          status: c.registrationStatus,
          guidebookUrl: c.guidebookUrl,
        };
      }).sort((a, b) => STATUS_PRIORITY[a.status] - STATUS_PRIORITY[b.status])
    : OLYMPIADS;

  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function openDropdown() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDropdownOpen(true);
  }

  function scheduleClose() {
    closeTimer.current = setTimeout(() => setDropdownOpen(false), 150);
  }

  const aboutCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function openAboutDropdown() {
    if (aboutCloseTimer.current) clearTimeout(aboutCloseTimer.current);
    setAboutDropdownOpen(true);
  }

  function scheduleAboutClose() {
    aboutCloseTimer.current = setTimeout(() => setAboutDropdownOpen(false), 150);
  }

  const otherLocale = locale === "id" ? "en" : "id";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Detail news/newsletter pages start with a light background, so keep the floating pill solid there.
  const isLightTopPage = /^\/(id|en)\/(news|newsletter)\/[^/]+/.test(pathname || "");
  const solidSurface = scrolled || mobileOpen || isLightTopPage;

  const href = (path: string) => `/${locale}${path}`;

  const isActive = (path: string) => {
    const target = href(path);
    if (path === "/") return pathname === target || pathname === `/${locale}`;
    return pathname?.startsWith(target) ?? false;
  };

  const navLinkClass = (active = false) =>
    clsx(
      "whitespace-nowrap text-xs 2xl:text-[13px] font-medium px-2 py-1 rounded-full transition-all duration-200",
      solidSurface
        ? active
          ? "bg-primary/10 text-primary font-semibold"
          : "text-gray-700 hover:text-primary hover:bg-primary/5"
        : active
          ? "bg-white/22 text-white font-semibold shadow-sm"
          : "text-white/95 hover:text-white hover:bg-white/15"
    );

  return (
    <nav
      className={clsx(
        "fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none transition-all duration-300 ease-out",
        scrolled ? "pt-1.5 sm:pt-2" : "pt-2.5 sm:pt-3"
      )}
    >
      <div
        className={clsx(
          "w-full xl:w-fit max-w-6xl mx-auto pointer-events-auto rounded-2xl xl:rounded-full origin-top transition-all duration-300 ease-out",
          scrolled && !mobileOpen ? "scale-[0.96] sm:scale-[0.93]" : "scale-100",
          solidSurface
            ? "bg-white/92 backdrop-blur-xl border border-primary/15 shadow-[0_12px_32px_-10px_rgba(102,68,155,0.22),0_4px_12px_-4px_rgba(0,0,0,0.08)]"
            : "bg-white/14 backdrop-blur-xl border border-white/30 shadow-[0_12px_32px_-10px_rgba(20,10,55,0.42),inset_0_1px_0_0_rgba(255,255,255,0.28)]"
        )}
      >
        <div
          className={clsx(
            "flex items-center justify-between transition-all duration-300 ease-out",
            scrolled
              ? "px-3 sm:px-3.5 h-9 sm:h-10 gap-1.5 xl:gap-3.5 2xl:gap-5"
              : "px-3.5 sm:px-4 h-11 sm:h-12 gap-2 xl:gap-5 2xl:gap-7"
          )}
        >
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <Link href={href("/")} className="flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg">
              <Image
                src="https://res.cloudinary.com/dvcufsiy1/image/upload/v1782429397/IYORA_BRAND_GUIDELINE_a6kwif.png"
                alt="IYORA"
                width={140}
                height={40}
                priority
                className={clsx(
                  "object-contain w-auto transition-all duration-300 ease-out",
                  scrolled ? "h-5 md:h-6" : "h-6 md:h-7",
                  !solidSurface ? "brightness-0 invert" : ""
                )}
              />
            </Link>

            <Link
              href={href("/kurasi")}
              className={clsx(
                "inline-flex items-center justify-center w-5 h-5 rounded-full transition-all duration-200",
                solidSurface
                  ? "bg-primary/10 text-primary border border-primary/20 hover:bg-primary/15"
                  : "bg-white/18 text-white border border-white/30 hover:bg-white/28 shadow-sm"
              )}
              aria-label={locale === "en" ? "Official Verified" : "Terverifikasi Resmi"}
              title={locale === "en" ? "Official Verified" : "Terverifikasi Resmi"}
            >
              <BadgeCheck size={11} className={solidSurface ? "text-teal-dark" : "text-teal-light"} />
            </Link>
          </div>

          <div className="hidden xl:flex items-center gap-0.5 2xl:gap-1">
            <Link href={href("/")} className={navLinkClass(isActive("/"))}>
              {t("home")}
            </Link>

            <div
              className="relative"
              onMouseEnter={openDropdown}
              onMouseLeave={scheduleClose}
            >
              <Link
                href={href("/competitions")}
                onClick={() => setDropdownOpen(false)}
                className={clsx(
                  navLinkClass(isActive("/competitions") || isActive("/winners")),
                  "flex items-center gap-1 cursor-pointer"
                )}
              >
                <span>{t("competitions")}</span>
                <ChevronDown
                  size={14}
                  className={clsx(
                    "transition-transform duration-200",
                    dropdownOpen && "rotate-180"
                  )}
                />
              </Link>

            <div
              className={clsx(
                "absolute top-full left-1/2 -translate-x-1/2 pt-2 transition-all duration-200",
                dropdownOpen
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-1 pointer-events-none"
              )}
            >
              <div className="bg-white rounded-2xl shadow-xl shadow-black/10 border border-gray-100 p-2 w-72 flex flex-col gap-1">
                <Link
                  href={href("/competitions/timeline")}
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-start gap-3 p-2.5 rounded-xl transition-all duration-150 hover:bg-gray-50 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                    <Calendar size={16} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-gray-800 group-hover:text-primary transition-colors">
                      {t("competitions_timeline")}
                    </div>
                    <p className="text-[11px] text-gray-400 leading-tight mt-0.5">
                      {t("competitions_timeline_desc")}
                    </p>
                  </div>
                </Link>

                <Link
                  href={href("/winners")}
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-start gap-3 p-2.5 rounded-xl transition-all duration-150 hover:bg-gray-50 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                    <Trophy size={16} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-gray-800 group-hover:text-primary transition-colors flex items-center gap-1.5">
                      <span>{t("winners")}</span>
                      <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded-full">🏆 New</span>
                    </div>
                    <p className="text-[11px] text-gray-400 leading-tight mt-0.5">
                      {t("competitions_winners_desc")}
                    </p>
                  </div>
                </Link>

                <div className="pt-2 mt-1 border-t border-gray-100">
                  <Link
                    href={href("/competitions")}
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center justify-center w-full py-1.5 text-xs font-semibold text-primary hover:underline gap-1"
                  >
                    <span>{t("all_competitions")}</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <Link href={href("/calendar")} className={navLinkClass(isActive("/calendar"))}>
            {t("calendar")}
          </Link>

          <Link href={href("/gallery/photo")} className={navLinkClass(isActive("/gallery"))}>
            {t("gallery")}
          </Link>

          <Link href={href("/newsletter")} className={navLinkClass(isActive("/newsletter"))}>
            {t("newsletter")}
          </Link>
          <Link href={href("/partners")} className={navLinkClass(isActive("/partners"))}>
            {t("partners")}
          </Link>

          <Link href={href("/news")} className={navLinkClass(isActive("/news"))}>
            {t("news")}
          </Link>

          <div
            className="relative"
            onMouseEnter={openAboutDropdown}
            onMouseLeave={scheduleAboutClose}
          >
            <Link
              href={href("/about")}
              onClick={() => setAboutDropdownOpen(false)}
              className={clsx(
                navLinkClass(isActive("/about") || isActive("/team") || isActive("/contact")),
                "flex items-center gap-1 cursor-pointer"
              )}
            >
              {t("about")}
              <ChevronDown
                size={14}
                className={clsx(
                  "transition-transform duration-200",
                  aboutDropdownOpen && "rotate-180"
                )}
              />
            </Link>

            <div
              className={clsx(
                "absolute top-full right-0 w-72 pt-2 transition-all duration-200",
                aboutDropdownOpen
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-1 pointer-events-none"
              )}
            >
              <div className="bg-white rounded-2xl shadow-xl shadow-black/10 border border-gray-100 p-2 flex flex-col gap-1">
                {ABOUT_MENU.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.key}
                      href={href(item.href)}
                      onClick={() => setAboutDropdownOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-xl transition-all duration-150 hover:bg-gray-50 group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-white transition-colors">
                        <Icon size={16} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-gray-800 group-hover:text-primary transition-colors">
                          {t(item.labelKey)}
                        </div>
                        <p className="text-[11px] text-gray-400 leading-tight mt-0.5">
                          {t(item.descKey)}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <Link href={href("/faq")} className={navLinkClass(isActive("/faq"))}>
            {t("faq")}
          </Link>

          {/* Language switcher */}
          <Link
            href={`/${otherLocale}`}
            className={clsx(
              "text-[11px] font-bold px-2.5 py-1 rounded-full border transition-all duration-200",
              solidSurface
                ? "border-gray-200 bg-gray-50/80 text-gray-700 hover:border-primary hover:text-primary"
                : "border-white/45 bg-white/10 text-white hover:border-white hover:bg-white/20"
            )}
          >
            {otherLocale.toUpperCase()}
          </Link>

          {/* Dashboard button */}
          <a
            href="https://dashboard.iyora.or.id/"
            target="_blank"
            rel="noopener noreferrer"
            className={clsx(
              "inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-full transition-all duration-200 hover:-translate-y-0.5",
              solidSurface
                ? "bg-primary text-white shadow-md shadow-primary/25 hover:opacity-95"
                : "bg-white text-primary shadow-md shadow-black/15 hover:bg-white/95"
            )}
          >
            <LayoutDashboard size={12} />
            DASHBOARD
          </a>
        </div>

        {/* Mobile hamburger */}
        <div className="xl:hidden flex items-center">
          <button
            className={clsx(
              "p-1.5 rounded-full transition-colors",
              solidSurface
                ? "text-gray-800 hover:bg-gray-100"
                : "text-white hover:bg-white/15"
            )}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
        </div>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="max-w-7xl mx-auto mt-2.5 pointer-events-auto xl:hidden bg-white/95 backdrop-blur-xl rounded-2xl border border-gray-200/80 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.22)] max-h-[calc(100vh-5.5rem)] overflow-y-auto">
          <div className="px-5 py-4 flex flex-col gap-1">
            <Link
              href={href("/")}
              className="py-3 text-gray-800 font-medium border-b border-gray-50 hover:text-primary transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {t("home")}
            </Link>
            {/* Mobile Competitions accordion */}
            <button
              className="py-3 text-gray-800 font-medium border-b border-gray-50 hover:text-primary transition-colors flex items-center justify-between w-full cursor-pointer"
              onClick={() => setMobileCompetitionsOpen((v) => !v)}
            >
              <span>{t("competitions")}</span>
              <ChevronDown
                size={16}
                className={clsx(
                  "transition-transform duration-200",
                  mobileCompetitionsOpen && "rotate-180"
                )}
              />
            </button>
            {mobileCompetitionsOpen && (
              <div className="pl-4 pb-2 flex flex-col gap-0.5">
                <Link
                  href={href("/competitions/timeline")}
                  className="py-2.5 text-sm text-gray-600 hover:text-primary transition-colors flex items-center gap-2.5"
                  onClick={() => setMobileOpen(false)}
                >
                  <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
                    <Calendar size={14} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-800">{t("competitions_timeline")}</span>
                    <span className="text-[11px] text-gray-400">{t("competitions_timeline_desc")}</span>
                  </div>
                </Link>
                <Link
                  href={href("/winners")}
                  className="py-2.5 text-sm text-gray-600 hover:text-primary transition-colors flex items-center gap-2.5"
                  onClick={() => setMobileOpen(false)}
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                    <Trophy size={14} />
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1.5">
                      <span className="font-medium text-gray-800">{t("winners")}</span>
                      <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.2 rounded-full">🏆 New</span>
                    </div>
                    <span className="text-[11px] text-gray-400">{t("competitions_winners_desc")}</span>
                  </div>
                </Link>
                <Link
                  href={href("/competitions")}
                  className="py-2 text-xs text-primary font-semibold hover:underline"
                  onClick={() => setMobileOpen(false)}
                >
                  {t("all_competitions")} →
                </Link>
              </div>
            )}
            <Link
              href={href("/calendar")}
              className="py-3 text-gray-800 font-medium border-b border-gray-50 hover:text-primary transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {t("calendar")}
            </Link>
            <Link
              href={href("/gallery/photo")}
              className="py-3 text-gray-800 font-medium border-b border-gray-50 hover:text-primary transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {t("gallery")}
            </Link>
            <Link
              href={href("/newsletter")}
              className="py-3 text-gray-800 font-medium border-b border-gray-50 hover:text-primary transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {t("newsletter")}
            </Link>
            <Link
              href={href("/partners")}
              className="py-3 text-gray-800 font-medium border-b border-gray-50 hover:text-primary transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {t("partners")}
            </Link>
            <Link
              href={href("/news")}
              className="py-3 text-gray-800 font-medium border-b border-gray-50 hover:text-primary transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {t("news")}
            </Link>
            {/* Mobile About Us accordion */}
            <button
              className="py-3 text-gray-800 font-medium border-b border-gray-50 hover:text-primary transition-colors flex items-center justify-between w-full cursor-pointer"
              onClick={() => setMobileAboutOpen((v) => !v)}
            >
              <span>{t("about")}</span>
              <ChevronDown
                size={16}
                className={clsx(
                  "transition-transform duration-200",
                  mobileAboutOpen && "rotate-180"
                )}
              />
            </button>
            {mobileAboutOpen && (
              <div className="pl-4 pb-2 flex flex-col gap-0.5">
                {ABOUT_MENU.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.key}
                      href={href(item.href)}
                      className="py-2.5 text-sm text-gray-600 hover:text-primary transition-colors flex items-center gap-2.5"
                      onClick={() => setMobileOpen(false)}
                    >
                      <div className="w-7 h-7 rounded-lg bg-primary/5 text-primary flex items-center justify-center flex-shrink-0">
                        <Icon size={14} />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-medium text-gray-800">{t(item.labelKey)}</span>
                        <span className="text-[11px] text-gray-400">{t(item.descKey)}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
            <Link
              href={href("/faq")}
              className="py-3 text-gray-800 font-medium border-b border-gray-50 hover:text-primary transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {t("faq")}
            </Link>
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <a
                href="https://dashboard.iyora.or.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full bg-primary text-white hover:opacity-90 transition-all"
                onClick={() => setMobileOpen(false)}
              >
                <LayoutDashboard size={14} />
                DASHBOARD
              </a>
              <Link
                href={`/${otherLocale}`}
                className="inline-block text-xs font-bold px-4 py-2 rounded-full border border-gray-300 text-gray-700 hover:border-primary hover:text-primary transition-all"
                onClick={() => setMobileOpen(false)}
              >
                Switch to {otherLocale.toUpperCase()}
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
