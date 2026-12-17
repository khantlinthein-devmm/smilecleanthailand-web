"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LINE_URL, MESSENGER_URL } from "@/lib/site";
import { IconCalendar, IconChat, IconMessenger } from "./icons";

/** Header navigation that highlights the current page (desktop underline + mobile drawer). */
export default function NavLinks({
  links,
  base,
  variant,
  bookingLabel,
  lineLabel,
}: {
  links: { href: string; label: string }[];
  base: string;
  variant: "desktop" | "mobile";
  bookingLabel?: string;
  lineLabel?: string;
}) {
  const pathname = usePathname() ?? base;
  const isActive = (href: string) => (href === base ? pathname === base : pathname.startsWith(href));
  const navRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);

  // A single underline that glides to the hovered link and back to the current page.
  const moveBar = (el: HTMLElement | null | undefined) => {
    const bar = barRef.current;
    if (!bar) return;
    if (!el) {
      bar.style.opacity = "0";
      return;
    }
    bar.style.opacity = "1";
    bar.style.width = `${el.offsetWidth - 24}px`;
    bar.style.transform = `translateX(${el.offsetLeft + 12}px)`;
  };
  const activeLink = () => navRef.current?.querySelector<HTMLElement>('[aria-current="page"]');

  useEffect(() => {
    if (variant !== "desktop") return;
    moveBar(activeLink());
    const onResize = () => moveBar(activeLink());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [pathname, variant]);

  useEffect(() => {
    if (variant !== "mobile" || !open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, variant]);

  if (variant === "desktop") {
    return (
      <nav
        ref={navRef}
        onMouseLeave={() => moveBar(activeLink())}
        className="relative hidden xl:flex items-center gap-1 text-[0.9375rem] font-medium whitespace-nowrap self-stretch"
      >
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            onMouseEnter={(e) => moveBar(e.currentTarget)}
            aria-current={isActive(l.href) ? "page" : undefined}
            className={`relative px-3 py-2 transition-colors ${isActive(l.href) ? "text-ink" : "text-slate-500 hover:text-ink"}`}
          >
            {l.label}
          </Link>
        ))}
        <span
          ref={barRef}
          aria-hidden
          className="absolute left-0 bottom-0 h-[3px] rounded-full bg-gradient-to-r from-sky-400 to-blue-600 opacity-0 transition-[transform,width,opacity] duration-300 ease-out"
        />
      </nav>
    );
  }

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        className="w-11 h-11 rounded-xl border border-slate-200 bg-white text-ink flex items-center justify-center hover:border-sky-300 active:scale-95 transition cursor-pointer"
      >
        {open ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" className="w-5 h-5" aria-hidden>
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" className="w-5 h-5" aria-hidden>
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        )}
      </button>

      {open && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-50 bg-slate-950/35 backdrop-blur-xs" onClick={() => setOpen(false)}>
          <nav
            aria-label="Mobile navigation"
            onClick={(e) => e.stopPropagation()}
            className="bg-white border-b border-slate-200 shadow-2xl px-4 py-4 max-h-[calc(100dvh-4.5rem)] overflow-y-auto"
          >
            <ul className="grid gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`flex items-center min-h-[44px] px-4 py-2.5 rounded-xl text-base font-semibold transition-colors ${
                      isActive(l.href) ? "bg-sky-50 text-sky-700" : "text-ink hover:bg-slate-50"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-4 border-t border-slate-100 grid gap-2.5">
              {bookingLabel && (
                <Link
                  href={`${base}/booking`}
                  onClick={() => setOpen(false)}
                  className="btn btn-primary w-full justify-center min-h-[44px]"
                >
                  <IconCalendar className="w-4 h-4" />
                  {bookingLabel}
                </Link>
              )}
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={LINE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="btn btn-line justify-center min-h-[44px]"
                >
                  <IconChat className="w-4 h-4" />
                  {lineLabel ?? "LINE"}
                </a>
                <a
                  href={MESSENGER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="btn justify-center min-h-[44px] bg-[#0084FF] hover:bg-[#0073e6] text-white"
                >
                  <IconMessenger className="w-4 h-4" />
                  Messenger
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
