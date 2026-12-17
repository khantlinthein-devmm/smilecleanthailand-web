// Maps internal analytics action names to Meta Pixel standard conversion events
// and dispatches client-side GA4, LINE Tag, and Meta Pixel events safely.
export type FbConversionEvent = "Contact" | "Lead";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    _lt?: (...args: unknown[]) => void;
    _ltq?: unknown[];
    fbq?: (...args: unknown[]) => void;
  }
}

const CONTACT_ACTIONS = new Set([
  "click_line",
  "click_whatsapp",
  "click_messenger",
  "click_call",
  "booking_chat_click",
  "quick_quote_click",
]);

export function fbEventFor(action: string): FbConversionEvent | null {
  if (CONTACT_ACTIONS.has(action)) return "Contact";
  if (action === "booking_submit") return "Lead";
  return null;
}

export function trackEvent(action: string, category: string, label?: string) {
  if (typeof window !== "undefined") {
    if (typeof window.gtag === "function") {
      window.gtag("event", action, {
        event_category: category,
        event_label: label,
      });
    }
    if (typeof window._lt === "function") {
      window._lt("send", "cv", {
        type: action,
      });
    }
    const fbEvent = fbEventFor(action);
    if (fbEvent && typeof window.fbq === "function") {
      window.fbq("track", fbEvent, {
        content_category: category,
        content_name: label,
      });
    }
  }
}
