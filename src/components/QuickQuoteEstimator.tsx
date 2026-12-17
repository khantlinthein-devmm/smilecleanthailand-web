"use client";

import { useState } from "react";
import type { Locale } from "@/lib/site";
import { RATE_TEXT } from "@/lib/rates";
import { channelHref, messengerHref } from "@/lib/channels";
import {
  computeQuote,
  formatBaht,
  hourChoices,
  quoteLabels,
  quoteMessage,
  type PropertyType,
  type ServiceFocus,
} from "@/lib/quote";
import { quoteUiText } from "@/lib/quoteText";
import { trackEvent } from "@/lib/pixel";
import { IconChat, IconMessenger, IconSparkle } from "./icons";
import Reveal from "./Reveal";

const PROPERTIES: PropertyType[] = ["condo", "house", "office"];
const FOCUSES: ServiceFocus[] = ["weekly", "basic", "deep"];

export default function QuickQuoteEstimator({
  lang,
  defaultProperty = "condo",
  defaultFocus = "weekly",
  area,
}: {
  lang: Locale;
  defaultProperty?: PropertyType;
  defaultFocus?: ServiceFocus;
  area?: string;
}) {
  const [property, setProperty] = useState<PropertyType>(defaultProperty);
  const [focus, setFocus] = useState<ServiceFocus>(defaultFocus);
  const [hours, setHours] = useState<number>(3);
  const [copied, setCopied] = useState(false);

  const ui = quoteUiText(lang);
  const labels = quoteLabels(lang);
  const hoursList = hourChoices(focus);
  const input = { property, focus, hours, area };
  const quote = computeQuote(input);
  const message = quoteMessage(input, quote, lang);
  const note = RATE_TEXT[lang].bkEstimateNote;
  const priceText = `${quote.isFrom ? ui.fromPrefix : quote.isEstimate ? ui.approxPrefix : ""}${formatBaht(quote.price)}${quote.isFrom ? "" : ui.perVisitSuffix}`;
  const isThai = lang === "th";

  const lineHref = channelHref("line", message, "");
  const messengerUrl = messengerHref(message);
  const trackLabel = `${focus}_${property}`;
  const handleLineClick = () => {
    trackEvent("quick_quote_click", "conversion", trackLabel);
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(message).then(() => setCopied(true)).catch(() => {});
    }
  };

  return (
    <section className="container-x py-10 md:py-14">
      <Reveal>
        <div className="card p-4 sm:p-6 md:p-10 border border-sky-200/80 bg-gradient-to-br from-sky-50/70 via-white to-white shadow-lg shadow-sky-900/5 overflow-hidden">
          <div className="grid lg:grid-cols-[1.25fr_0.9fr] gap-6 md:gap-8 items-center">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-100/80 px-3 py-1 rounded-full">
                <IconSparkle className="w-3.5 h-3.5" />
                {ui.eyebrow}
              </span>
              <h2 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight text-ink">{ui.title}</h2>
              <p className="mt-2 text-sm md:text-base text-slate-600">{ui.subtitle}</p>

              <div className="mt-6 grid gap-5">
                <div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">{ui.propertyLabel}</div>
                  <div className="grid grid-cols-3 gap-2">
                    {PROPERTIES.map((p) => (
                      <button
                        key={p}
                        type="button"
                        aria-pressed={property === p}
                        onClick={() => setProperty(p)}
                        className={`min-h-[44px] px-1.5 sm:px-4 py-2 rounded-xl text-[11px] sm:text-sm leading-tight font-semibold border transition cursor-pointer text-center ${
                          property === p
                            ? "bg-sky-600 text-white border-sky-600 shadow-sm"
                            : "bg-white text-ink border-slate-200 hover:border-sky-300"
                        }`}
                      >
                        {labels.property[p]}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">{ui.focusLabel}</div>
                  <div className="grid grid-cols-3 gap-2">
                    {FOCUSES.map((f) => (
                      <button
                        key={f}
                        type="button"
                        aria-pressed={focus === f}
                        onClick={() => setFocus(f)}
                        className={`min-h-[44px] px-1.5 sm:px-4 py-2 rounded-xl text-[11px] sm:text-sm leading-tight font-semibold border transition cursor-pointer text-center ${
                          focus === f
                            ? "bg-sky-600 text-white border-sky-600 shadow-sm"
                            : "bg-white text-ink border-slate-200 hover:border-sky-300"
                        }`}
                      >
                        {labels.focus[f]}
                      </button>
                    ))}
                  </div>
                </div>

                {hoursList.length > 0 && (
                  <div>
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">{ui.hoursLabel}</div>
                    <div className="grid grid-cols-4 gap-2">
                      {hoursList.map((h) => (
                        <button
                          key={h}
                          type="button"
                          aria-pressed={hours === h}
                          onClick={() => setHours(h)}
                          className={`min-h-[44px] px-1.5 sm:px-4 py-2 rounded-xl text-[11px] sm:text-sm leading-tight font-semibold border transition cursor-pointer text-center ${
                            hours === h
                              ? "bg-sky-600 text-white border-sky-600 shadow-sm"
                              : "bg-white text-ink border-slate-200 hover:border-sky-300"
                          }`}
                        >
                          {h} {ui.hoursUnit}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="min-w-0 rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 md:p-7 shadow-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">{ui.estimateLabel}</div>
              <div className="mt-2 text-3xl md:text-4xl font-black text-sky-700 tracking-tight">{priceText}</div>
              <p className="mt-3 text-xs leading-relaxed text-slate-500">{note}</p>

              <div className="mt-6 grid gap-2.5 min-w-0 w-full">
                {isThai ? (
                  <div className="grid gap-2.5 min-w-0 w-full">
                    <a
                      href={lineHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleLineClick}
                      className="btn btn-line w-full max-w-full justify-center min-h-[44px] !whitespace-normal text-center text-sm sm:text-[0.9375rem] !px-3 sm:!px-5"
                    >
                      <IconChat className="w-5 h-5 shrink-0" />
                      <span>{ui.ctaLine}</span>
                    </a>
                    <a
                      href={messengerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent("quick_quote_click", "conversion", trackLabel)}
                      className="btn w-full max-w-full justify-center min-h-[44px] !whitespace-normal text-center text-sm sm:text-[0.9375rem] !px-3 sm:!px-5 bg-[#0084FF] hover:bg-[#0073e6] text-white"
                    >
                      <IconMessenger className="w-5 h-5 shrink-0" />
                      <span>{ui.ctaMessenger}</span>
                    </a>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-2.5 min-w-0 w-full">
                    <a
                      href={messengerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent("quick_quote_click", "conversion", trackLabel)}
                      className="btn w-full sm:flex-1 max-w-full justify-center min-h-[44px] !whitespace-normal text-center text-sm sm:text-[0.9375rem] !px-3 sm:!px-5 bg-[#0084FF] hover:bg-[#0073e6] text-white"
                    >
                      <IconMessenger className="w-5 h-5 shrink-0" />
                      <span>{ui.ctaMessenger}</span>
                    </a>
                    <a
                      href={lineHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleLineClick}
                      className="btn btn-line w-full sm:w-auto max-w-full justify-center min-h-[44px] !whitespace-normal text-center text-sm sm:text-[0.9375rem] !px-3 sm:!px-5"
                    >
                      <IconChat className="w-5 h-5 shrink-0" />
                      <span>{ui.ctaLineSecondary}</span>
                    </a>
                  </div>
                )}
                {copied && (
                  <p className="text-xs font-medium text-emerald-700 text-center">{ui.ctaLineCopied}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
