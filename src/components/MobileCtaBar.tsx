"use client";

import { PHONE_LINK, type Locale } from "@/lib/site";
import { channelHref, messengerHref } from "@/lib/channels";
import { contactMessage } from "@/lib/quote";
import type { Dict } from "@/dictionaries";
import { IconChat, IconMessenger, IconPhone } from "./icons";
import { trackEvent } from "./Analytics";

/** Smart adaptive LINE / Messenger / Call sticky bar shown on phones only. */
export default function MobileCtaBar({ dict, lang }: { dict: Dict; lang: Locale }) {
  const msg = contactMessage(lang);
  const lineUrl = channelHref("line", msg, "");
  const messengerUrl = messengerHref(msg);
  const isThai = lang === "th";

  return (
    <nav
      aria-label="Quick contact"
      className="md:hidden fixed inset-x-0 bottom-0 z-50 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] bg-white/95 backdrop-blur-xl border-t border-slate-200/90 shadow-[0_-8px_24px_rgba(2,132,199,0.14)] flex items-center gap-2"
    >
      {isThai ? (
        <>
          {/* Primary Action for Thai customers: LINE */}
          <a
            href={lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("click_line", "mobile_bar", "LINE Chat")}
            className="flex-1 min-h-[44px] flex items-center justify-center gap-2 py-2.5 px-3 bg-[#06C755] hover:bg-[#05b34c] text-white rounded-xl font-bold text-xs shadow-md shadow-[#06C755]/20 active:scale-[0.98] transition-transform"
          >
            <IconChat className="w-4 h-4 shrink-0" />
            <span className="truncate">แชท LINE ประเมินราคา</span>
          </a>

          {/* Quick Call */}
          <a
            href={PHONE_LINK}
            aria-label="โทรด่วน"
            onClick={() => trackEvent("click_call", "mobile_bar", "Phone Call")}
            className="min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs shrink-0 active:scale-[0.98] transition-transform"
          >
            <IconPhone className="w-3.5 h-3.5" />
            <span>โทรด่วน</span>
          </a>

          {/* Messenger icon */}
          <a
            href={messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Messenger"
            onClick={() => trackEvent("click_messenger", "mobile_bar", "Messenger")}
            className="w-11 h-11 flex items-center justify-center bg-[#0084FF] hover:bg-[#0073e6] text-white rounded-xl shrink-0 shadow-sm active:scale-[0.98] transition-transform"
          >
            <IconMessenger className="w-5 h-5" />
          </a>
        </>
      ) : (
        <>
          {/* Primary Action for Expat/International customers: Messenger */}
          <a
            href={messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("click_messenger", "mobile_bar", "Messenger")}
            className="flex-1 min-h-[44px] flex items-center justify-center gap-2 py-2.5 px-3 bg-[#0084FF] hover:bg-[#0073e6] text-white rounded-xl font-bold text-xs shadow-md shadow-[#0084FF]/20 active:scale-[0.98] transition-transform"
          >
            <IconMessenger className="w-4 h-4 shrink-0" />
            <span className="truncate">Messenger Quote</span>
          </a>

          {/* Quick Call */}
          <a
            href={PHONE_LINK}
            aria-label={dict.mobileBar.call}
            onClick={() => trackEvent("click_call", "mobile_bar", "Phone Call")}
            className="min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs shrink-0 active:scale-[0.98] transition-transform"
          >
            <IconPhone className="w-3.5 h-3.5" />
            <span>{dict.mobileBar.call}</span>
          </a>

          {/* LINE icon */}
          <a
            href={lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={dict.mobileBar.line}
            onClick={() => trackEvent("click_line", "mobile_bar", "LINE Chat")}
            className="w-11 h-11 flex items-center justify-center bg-[#06C755] hover:bg-[#05b34c] text-white rounded-xl shrink-0 shadow-sm active:scale-[0.98] transition-transform"
          >
            <IconChat className="w-5 h-5" />
          </a>
        </>
      )}
    </nav>
  );
}
