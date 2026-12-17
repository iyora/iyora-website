"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * foto gradasi — Background gradasi foto event offline pada Hero Section.
 * Untuk menghapus fitur ini, cukup hapus komponen <FotoGradasi /> di HeroSection.tsx
 * (dan file ini beserta folder public/images/foto-gradasi bila tidak lagi diperlukan).
 */
const OFFLINE_EVENT_PHOTOS = [
  {
    src: "/images/foto-gradasi/offline-1.jpg",
    alt: "Peserta kompetisi offline IYORA saat sesi ujian",
  },
  {
    src: "/images/foto-gradasi/offline-2.jpg",
    alt: "Sesi pengalungan medali acara penghargaan offline IYORA",
  },
  {
    src: "/images/foto-gradasi/offline-3.jpg",
    alt: "Sambutan acara pembukaan kompetisi offline IYORA",
  },
  {
    src: "/images/foto-gradasi/offline-4.jpg",
    alt: "Penyerahan penghargaan di panggung event offline IYORA",
  },
];

const SLIDE_INTERVAL_MS = 6000;

export default function FotoGradasi() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % OFFLINE_EVENT_PHOTOS.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  const currentPhoto = OFFLINE_EVENT_PHOTOS[activeIndex];

  return (
    <div
      id="foto-gradasi"
      data-section="foto gradasi"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Foto dokumentasi event offline dengan transisi lembut */}
      <AnimatePresence mode="sync">
        <motion.img
          key={currentPhoto.src}
          src={currentPhoto.src}
          alt={currentPhoto.alt}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 0.34, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
          className="absolute inset-0 h-full w-full object-cover object-center mix-blend-luminosity contrast-110"
        />
      </AnimatePresence>

      {/* Lapisan gradasi warna khas IYORA (ungu ke toska) agar menyatu dengan Hero */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#66449b]/70 via-[#4d79a9]/45 to-[#39bcbe]/70" />

      {/* Gradasi tepi atas-bawah dan vignette lembut agar teks putih tetap tajam terbaca */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#66449b]/45 via-transparent to-[#2e989f]/45" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(54,34,92,0.34)_0%,rgba(54,34,92,0.12)_55%,transparent_100%)]" />
    </div>
  );
}
