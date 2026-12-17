import type { Locale } from "@/lib/site";

export type QuoteUiText = {
  eyebrow: string;
  title: string;
  subtitle: string;
  propertyLabel: string;
  focusLabel: string;
  hoursLabel: string;
  hoursUnit: string;
  estimateLabel: string;
  fromPrefix: string;
  approxPrefix: string;
  perVisitSuffix: string;
  ctaLine: string;
  ctaLineCopied: string;
  ctaMessenger: string;
  ctaLineSecondary: string;
};

const EN: QuoteUiText = {
  eyebrow: "Instant Quote",
  title: "Estimate your price & book in 1 tap",
  subtitle: "Pick your property, service and hours — then send the summary straight to our team.",
  propertyLabel: "1. Property type",
  focusLabel: "2. Service type",
  hoursLabel: "3. Hours per visit",
  hoursUnit: "hrs",
  estimateLabel: "Estimated price",
  fromPrefix: "From ",
  approxPrefix: "Approx. ",
  perVisitSuffix: " / visit",
  ctaLine: "Send quote on LINE",
  ctaLineCopied: "Quote copied — paste in LINE chat",
  ctaMessenger: "Send this quote on Messenger",
  ctaLineSecondary: "LINE",
};

const TH: QuoteUiText = {
  eyebrow: "ประเมินราคาด่วน",
  title: "เช็กราคาเบื้องต้นแล้วทัก LINE จองคิวได้ทันที",
  subtitle: "เลือกประเภทสถานที่ บริการ และชั่วโมง ระบบจะสรุปข้อความพร้อมส่งเข้า LINE ให้เลย",
  propertyLabel: "1. ประเภทสถานที่",
  focusLabel: "2. ประเภทบริการ",
  hoursLabel: "3. จำนวนชั่วโมงต่อครั้ง",
  hoursUnit: "ชม.",
  estimateLabel: "ราคาประเมิน",
  fromPrefix: "เริ่มต้น ",
  approxPrefix: "ประมาณ ",
  perVisitSuffix: " / ครั้ง",
  ctaLine: "ส่งรายละเอียดเข้า LINE เพื่อจองคิว",
  ctaLineCopied: "คัดลอกข้อความสรุปแล้ว กดวางส่งใน LINE ได้เลย",
  ctaMessenger: "ส่งราคาเข้า Messenger",
  ctaLineSecondary: "LINE",
};

export function quoteUiText(locale: Locale): QuoteUiText {
  return locale === "th" ? TH : EN;
}
