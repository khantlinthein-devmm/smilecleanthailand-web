"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { LINE_URL, MESSENGER_URL, type Locale } from "@/lib/site";
import { trackEvent } from "@/lib/pixel";
import { IconChat, IconMessenger } from "./icons";
import Snowfall from "./Snowfall";

const STORAGE_KEY = "smileclean_xmas_2026_closed";

export default function ChristmasPopup({ lang }: { lang: Locale }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      // Ignore storage access errors in private browsing.
    }
    const timer = window.setTimeout(() => setOpen(true), 250);
    return () => window.clearTimeout(timer);
  }, []);

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage access errors.
    }
  };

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
        className="relative z-10 w-full max-w-sm rounded-3xl bg-white shadow-2xl overflow-hidden animate-fade-up"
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
            sizes="(max-width: 420px) 100vw, 384px"
            className="object-cover"
            priority
          />
        </div>

        <div className="p-4 sm:p-5 text-center">
          <p className="text-sm font-semibold text-ink">
            {isThai
              ? "สุขสันต์วันคริสต์มาส จากทีม Smile Clean Thailand"
              : "Merry Christmas from Smile Clean Thailand"}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent("click_line", "christmas_popup", "LINE");
                close();
              }}
              className="btn btn-line min-h-[44px] justify-center !px-3"
            >
              <IconChat className="w-4 h-4 shrink-0" />
              <span>LINE</span>
            </a>
            <a
              href={MESSENGER_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent("click_messenger", "christmas_popup", "Messenger");
                close();
              }}
              className="btn min-h-[44px] justify-center !px-3 bg-[#0084FF] hover:bg-[#0073e6] text-white"
            >
              <IconMessenger className="w-4 h-4 shrink-0" />
              <span>Messenger</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
