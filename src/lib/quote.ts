// Instant price estimate for the quick-quote widget plus the pre-filled chat
// message sent to LINE / WhatsApp. Prices always come from rates.ts / site.ts.
import { CONDO_RATES, WEEKLY_HOUR_CHOICES, WEEKLY_MIN_HOURS, WEEKLY_RATES, weeklyVisitPrice } from "./rates";
import { SERVICE_STARTING_PRICES, type Locale } from "./site";

export type PropertyType = "condo" | "house" | "office";
export type ServiceFocus = "weekly" | "basic" | "deep";
export type QuoteInput = { property: PropertyType; focus: ServiceFocus; hours: number; area?: string };
export type Quote = { price: number; isFrom: boolean; isEstimate: boolean; serviceSlug: string };

function weeklyHourly(property: PropertyType): number {
  // Houses have no weekly rate of their own: use the condo rate as an estimate.
  const id = property === "office" ? "office" : "condo";
  const rate = WEEKLY_RATES.find((r) => r.id === id);
  if (!rate) throw new Error(`Missing weekly rate: ${id}`);
  return rate.hourly;
}

function condoPrice(id: "general" | "deep"): number {
  const rate = CONDO_RATES.find((r) => r.id === id);
  if (!rate) throw new Error(`Missing condo rate: ${id}`);
  return rate.price;
}

export function hourChoices(focus: ServiceFocus): number[] {
  return focus === "weekly" ? [...WEEKLY_HOUR_CHOICES] : [];
}

export function computeQuote({ property, focus, hours }: QuoteInput): Quote {
  if (focus === "weekly") {
    const h = Math.max(Number.isFinite(hours) ? hours : 0, WEEKLY_MIN_HOURS);
    return {
      price: weeklyVisitPrice(weeklyHourly(property), 1, h),
      isFrom: false,
      isEstimate: property === "house",
      serviceSlug: "weekly-cleaning",
    };
  }
  if (property === "office") {
    return { price: SERVICE_STARTING_PRICES["office-cleaning"], isFrom: true, isEstimate: false, serviceSlug: "office-cleaning" };
  }
  if (property === "house") {
    const slug = focus === "deep" ? "deep-cleaning" : "house-cleaning";
    return { price: SERVICE_STARTING_PRICES[slug], isFrom: true, isEstimate: false, serviceSlug: slug };
  }
  return { price: condoPrice(focus === "deep" ? "deep" : "general"), isFrom: true, isEstimate: false, serviceSlug: "condo-cleaning" };
}

export const formatBaht = (n: number) => `฿${n.toLocaleString("en-US")}`;

const LABELS = {
  th: {
    property: { condo: "คอนโด", house: "บ้าน", office: "ออฟฟิศ / บริษัท" },
    focus: { weekly: "แม่บ้านรายสัปดาห์", basic: "ทำความสะอาดทั่วไป", deep: "บิ๊กคลีนนิ่ง" },
  },
  en: {
    property: { condo: "Condo", house: "House", office: "Office / Company" },
    focus: { weekly: "Weekly maid", basic: "General cleaning", deep: "Deep cleaning" },
  },
} as const;

export function quoteLabels(locale: Locale) {
  return locale === "th" ? LABELS.th : LABELS.en;
}

export function quoteMessage(input: QuoteInput, quote: Quote, locale: Locale): string {
  const price = formatBaht(quote.price);
  if (locale === "th") {
    const l = LABELS.th;
    const hours = input.focus === "weekly" ? ` ${Math.max(input.hours, WEEKLY_MIN_HOURS)} ชั่วโมง` : "";
    const priceText = quote.isFrom ? `เริ่มต้น ${price}` : `${quote.isEstimate ? "ประมาณ " : ""}${price}/ครั้ง`;
    const area = input.area ? ` ย่าน${input.area}` : "";
    return `สวัสดีค่ะ สนใจบริการ${l.focus[input.focus]} (${l.property[input.property]})${hours} ราคาประเมิน ${priceText}${area} จากหน้าเว็บ ขอเช็กคิวว่างค่ะ`;
  }
  const l = LABELS.en;
  const hours = input.focus === "weekly" ? `, ${Math.max(input.hours, WEEKLY_MIN_HOURS)} hours` : "";
  const priceText = quote.isFrom ? `from ${price}` : `${quote.isEstimate ? "approx. " : ""}${price}/visit`;
  const area = input.area ? ` in ${input.area}` : "";
  return `Hi, I'm interested in ${l.focus[input.focus].toLowerCase()} (${l.property[input.property]}${hours})${area}. Website estimate: ${priceText}. Could you check availability?`;
}

export function contactMessage(locale: Locale, serviceTitle?: string): string {
  if (locale === "th") {
    return `สวัสดีค่ะ สนใจบริการ${serviceTitle ?? "ทำความสะอาด"} จากหน้าเว็บ ขอประเมินราคาค่ะ`;
  }
  return `Hi, I'm interested in ${serviceTitle ?? "your cleaning service"} (from your website). Could I get a quote?`;
}
