"use client";

import type { Locale } from "@/lib/site";
import { channelHref, messengerHref } from "@/lib/channels";
import { contactMessage } from "@/lib/quote";
import type { Dict } from "@/dictionaries";
import { IconLineBadge, IconMessenger, IconWhatsApp } from "./icons";
import { trackEvent } from "./Analytics";

/** Floating circular quick-chat buttons (WhatsApp, Messenger, LINE) at bottom-right. */
export default function MobileCtaBar({ dict, lang }: { dict: Dict; lang: Locale }) {
  const msg = contactMessage(lang);
  const waUrl = channelHref("whatsapp", msg, "");
  const messengerUrl = messengerHref(msg);
  const lineUrl = channelHref("line", msg, "");

  return (
    <nav
      aria-label="Quick contact"
      className="fixed right-4 bottom-5 pb-[env(safe-area-inset-bottom)] z-50 flex flex-col items-center gap-3"
    >
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        onClick={() => trackEvent("click_whatsapp", "floating_fab", "WhatsApp")}
        className="w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-lg shadow-[#25D366]/30 hover:scale-105 active:scale-95 transition-transform"
      >
        <IconWhatsApp className="w-6 h-6" />
      </a>
      <a
        href={messengerUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Messenger"
        onClick={() => trackEvent("click_messenger", "floating_fab", "Messenger")}
        className="w-12 h-12 rounded-full bg-[#0084FF] hover:bg-[#0073e6] text-white flex items-center justify-center shadow-lg shadow-[#0084FF]/30 hover:scale-105 active:scale-95 transition-transform"
      >
        <IconMessenger className="w-6 h-6" />
      </a>
      <a
        href={lineUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={dict.mobileBar.line}
        onClick={() => trackEvent("click_line", "floating_fab", "LINE Chat")}
        className="w-12 h-12 rounded-full bg-[#06C755] hover:bg-[#05b34c] text-white flex items-center justify-center shadow-lg shadow-[#06C755]/30 hover:scale-105 active:scale-95 transition-transform"
      >
        <IconLineBadge className="w-7 h-7" />
      </a>
    </nav>
  );
}
