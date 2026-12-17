"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const CARD_SELECTOR = [
  "main article",
  'main [class*="card"]',
  "main .rounded-xl.border",
  "main .rounded-2xl.border",
  "main .rounded-3xl.border",
].join(", ");

/** Efek 3D tilt saat kursor diarahkan ke seluruh card di halaman `main`. */
export default function CardTilt3D() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let aktif: HTMLElement | null = null;

    const reset = () => {
      if (aktif) {
        aktif.style.transform = "";
        aktif = null;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const target = e.target as HTMLElement | null;
      const card = target?.closest<HTMLElement>(CARD_SELECTOR) ?? null;

      if (!card || card.closest("[role='dialog'], form")) {
        reset();
        return;
      }

      const r = card.getBoundingClientRect();
      if (!r.width || !r.height || r.width > 680 || r.height > 680) {
        reset();
        return;
      }

      if (aktif && aktif !== card) {
        aktif.style.transform = "";
      }
      aktif = card;
      card.classList.add("iyora-tilt-card");

      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateX(${(-y * 16).toFixed(2)}deg) rotateY(${(x * 16).toFixed(2)}deg)`;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);

    return () => {
      reset();
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
    };
  }, [pathname]);

  return null;
}
