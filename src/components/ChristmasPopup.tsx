"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Locale } from "@/lib/site";
import Snowfall from "./Snowfall";

export default function ChristmasPopup({ lang }: { lang: Locale }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setOpen(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  const isThai = lang === "th";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Merry Christmas from Smile Clean Thailand"
      onClick={close}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
    >
      <Snowfall />
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-md sm:max-w-lg rounded-3xl bg-white shadow-2xl overflow-hidden animate-fade-up"
      >
        <button
          type="button"
          onClick={close}
          aria-label={isThai ? "ปิดหน้าต่าง" : "Close"}
          className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-slate-800 shadow-md flex items-center justify-center cursor-pointer active:scale-95 transition"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" className="w-5 h-5" aria-hidden>
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="relative aspect-square w-full bg-amber-50">
          <Image
            src="/christmas-2026.jpg"
            alt="Merry Christmas — Smile Clean Thailand"
            fill
            sizes="(max-width: 560px) 100vw, 512px"
            className="object-cover"
            priority
          />
        </div>
      </div>
    </div>
  );
}
