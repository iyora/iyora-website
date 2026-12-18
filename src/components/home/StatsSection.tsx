"use client";

import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { Globe2, GraduationCap, Medal, Trophy } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { StatistikSitus } from "@/data/statistik";

interface StatItem {
  value: number;
  suffix: string;
  labelKey: "olympiads" | "countries" | "students" | "medals";
  colorClass: string;
  cardBg: string;
  accentBar: string;
  glowBg: string;
  iconWrap: string;
  Icon: LucideIcon;
  href: string;
}

function CardThemeBackground({ type }: { type: StatItem["labelKey"] }) {
  if (type === "olympiads") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 160 160"
        className="pointer-events-none absolute -right-4 -bottom-4 w-36 h-36 text-[#66449b] opacity-[0.09] group-hover:text-white group-hover:opacity-20 group-hover:scale-105 transition-all duration-300"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      >
        {/* Atom / Science Olympiad motif */}
        <ellipse cx="80" cy="80" rx="56" ry="22" transform="rotate(30 80 80)" />
        <ellipse cx="80" cy="80" rx="56" ry="22" transform="rotate(-30 80 80)" />
        <ellipse cx="80" cy="80" rx="56" ry="22" transform="rotate(90 80 80)" />
        <circle cx="80" cy="80" r="8" fill="currentColor" />
      </svg>
    );
  }
  if (type === "countries") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 160 160"
        className="pointer-events-none absolute -right-5 -bottom-5 w-40 h-40 text-[#239698] opacity-[0.11] group-hover:text-white group-hover:opacity-20 group-hover:scale-105 transition-all duration-300"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
      >
        {/* Globe / Meridian motif */}
        <circle cx="80" cy="80" r="54" />
        <ellipse cx="80" cy="80" rx="28" ry="54" />
        <line x1="26" y1="80" x2="134" y2="80" />
        <path d="M35 52 C58 60, 102 60, 125 52" />
        <path d="M35 108 C58 100, 102 100, 125 108" />
      </svg>
    );
  }
  if (type === "students") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 160 160"
        className="pointer-events-none absolute -right-4 -bottom-4 w-36 h-36 text-[#d97706] opacity-[0.1] group-hover:text-white group-hover:opacity-20 group-hover:scale-105 transition-all duration-300"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Graduation cap + students motif */}
        <polygon points="80,34 134,58 80,82 26,58" />
        <path d="M46 68 v28 c0 12 68 12 68 0 V68" />
        <line x1="130" y1="60" x2="130" y2="104" />
        <circle cx="130" cy="109" r="5" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 160"
      className="pointer-events-none absolute -right-4 -bottom-4 w-36 h-36 text-[#66449b] opacity-[0.09] group-hover:text-white group-hover:opacity-20 group-hover:scale-105 transition-all duration-300"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Medal & ribbon motif */}
      <path d="M52 24 L72 62" />
      <path d="M108 24 L88 62" />
      <circle cx="80" cy="96" r="36" />
      <circle cx="80" cy="96" r="24" />
      <polygon points="80,78 85,90 98,91 88,100 91,112 80,106 69,112 72,100 62,91 75,90" fill="currentColor" />
    </svg>
  );
}

interface StatsSectionProps {
  stats: StatistikSitus;
}

/**
 * Keempatnya dihitung dari data peserta dan hasil yang sudah diumumkan, jadi
 * ditulis apa adanya tanpa "+". Angka bulat yang dibesar-besarkan justru yang
 * pertama diperiksa calon mitra.
 */
function getStats(s: StatistikSitus, locale: string): StatItem[] {
  return [
    {
      value: s.disciplines,
      suffix: "",
      labelKey: "olympiads",
      colorClass: "text-[#66449b] group-hover:text-white transition-colors duration-300",
      cardBg: "bg-gradient-to-br from-purple-50/90 via-white to-indigo-50/80 hover:from-[#66449b] hover:via-purple-700 hover:to-indigo-800 hover:border-purple-500",
      accentBar: "from-[#66449b] to-purple-500",
      glowBg: "bg-[#66449b]",
      iconWrap: "bg-[#66449b]/10 text-[#66449b] border-[#66449b]/20 group-hover:bg-white/20 group-hover:text-white group-hover:border-white/30",
      Icon: Trophy,
      href: `/${locale}/competitions`,
    },
    {
      value: s.countries,
      suffix: "",
      labelKey: "countries",
      colorClass: "text-[#39bcbe] group-hover:text-white transition-colors duration-300",
      cardBg: "bg-gradient-to-br from-teal-50/90 via-white to-cyan-50/80 hover:from-[#239698] hover:via-teal-600 hover:to-cyan-700 hover:border-teal-500",
      accentBar: "from-[#39bcbe] to-teal-400",
      glowBg: "bg-[#39bcbe]",
      iconWrap: "bg-[#39bcbe]/12 text-[#239698] border-[#39bcbe]/25 group-hover:bg-white/20 group-hover:text-white group-hover:border-white/30",
      Icon: Globe2,
      href: `/${locale}/countries`,
    },
    {
      value: s.students,
      suffix: "",
      labelKey: "students",
      colorClass: "text-[#fb9722] group-hover:text-white transition-colors duration-300",
      cardBg: "bg-gradient-to-br from-amber-50/90 via-white to-orange-50/80 hover:from-[#f59e0b] hover:via-orange-500 hover:to-amber-600 hover:border-amber-500",
      accentBar: "from-[#fb9722] to-amber-400",
      glowBg: "bg-[#fb9722]",
      iconWrap: "bg-[#fb9722]/12 text-[#d97706] border-[#fb9722]/25 group-hover:bg-white/20 group-hover:text-white group-hover:border-white/30",
      Icon: GraduationCap,
      href: `/${locale}/winners`,
    },
    {
      value: s.medals,
      suffix: "",
      labelKey: "medals",
      colorClass: "text-[#66449b] group-hover:text-white transition-colors duration-300",
      cardBg: "bg-gradient-to-br from-indigo-50/90 via-white to-purple-50/80 hover:from-indigo-600 hover:via-[#66449b] hover:to-purple-800 hover:border-indigo-500",
      accentBar: "from-[#66449b] to-indigo-500",
      glowBg: "bg-[#66449b]",
      iconWrap: "bg-[#66449b]/10 text-[#66449b] border-[#66449b]/20 group-hover:bg-white/20 group-hover:text-white group-hover:border-white/30",
      Icon: Medal,
      href: `/${locale}/winners`,
    },
  ];
}

function CountUp({
  target,
  suffix,
  colorClass,
}: {
  target: number;
  suffix: string;
  colorClass: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) =>
    target >= 1000
      ? `${Math.round(v / 1000)}K`
      : Math.round(v).toString()
  );

  useEffect(() => {
    if (inView) {
      const controls = animate(count, target, {
        duration: 2,
        ease: [0.25, 0, 0, 1] as const,
      });
      return controls.stop;
    }
  }, [inView, count, target]);

  return (
    <span
      ref={ref}
      className={`text-5xl md:text-6xl font-extrabold tabular-nums ${colorClass}`}
    >
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export default function StatsSection({ stats: angka }: StatsSectionProps) {
  const t = useTranslations("stats");
  const locale = useLocale();
  const stats = getStats(angka, locale);

  return (
    <section className="bg-[#f8f7fc] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold text-primary">
            {t("title")}
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-7">
          {stats.map((stat, i) => {
            const Icon = stat.Icon;
            return (
              <motion.div
                key={stat.labelKey}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link
                  href={stat.href}
                  className={`group relative flex flex-col justify-between h-full ${stat.cardBg} rounded-3xl p-6 sm:p-7 border border-gray-200/80 shadow-sm hover:shadow-2xl hover:shadow-primary/15 hover:border-primary/35 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden cursor-pointer`}
                >
                  {/* Top gradient accent bar */}
                  <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${stat.accentBar}`} />

                  {/* Decorative themed background */}
                  <CardThemeBackground type={stat.labelKey} />

                  {/* Decorative ambient glow */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-6 -bottom-6 w-24 h-24 rounded-full blur-2xl opacity-10 group-hover:opacity-25 transition-opacity duration-300 ${stat.glowBg}`}
                  />

                  {/* Top Row: Icon */}
                  <div className="relative z-10 flex items-center mb-5 pt-1">
                    <span className={`inline-flex items-center justify-center w-10 h-10 rounded-2xl border transition-colors duration-300 ${stat.iconWrap}`}>
                      <Icon size={19} />
                    </span>
                  </div>

                  {/* Metric & Label */}
                  <div className="relative z-10 text-left">
                    <CountUp target={stat.value} suffix={stat.suffix} colorClass={stat.colorClass} />
                    <p className="mt-2 text-xs sm:text-sm font-semibold text-gray-600 group-hover:text-white/90 leading-snug transition-colors duration-300">
                      {t(stat.labelKey)}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
