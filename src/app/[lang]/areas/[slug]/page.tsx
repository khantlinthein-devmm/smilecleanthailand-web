import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AREA_LOCALES, AREAS, type AreaLocale } from "@/lib/areas";
import { getDictionary } from "@/dictionaries";
import { SERVICES } from "@/data";
import { SERVICE_STARTING_PRICES, SITE_URL, pageMeta } from "@/lib/site";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import ServiceImage from "@/components/ServiceImage";
import QuickQuoteEstimator from "@/components/QuickQuoteEstimator";
import HowItWorks from "@/components/HowItWorks";
import CtaBand from "@/components/CtaBand";
import { IconArrow, IconPin } from "@/components/icons";

function isAreaLocale(lang: string): lang is AreaLocale {
  return (AREA_LOCALES as readonly string[]).includes(lang);
}

export function generateStaticParams() {
  const out: { lang: string; slug: string }[] = [];
  for (const lang of AREA_LOCALES) for (const a of AREAS) out.push({ lang, slug: a.slug });
  return out;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isAreaLocale(lang)) return {};
  const area = AREAS.find((a) => a.slug === slug);
  if (!area) return {};
  const t = area[lang];
  const baseMeta = pageMeta(lang, `/areas/${slug}`, t.title, t.description);
  return {
    ...baseMeta,
    title: { absolute: t.title },
    openGraph: { ...baseMeta.openGraph, title: t.title },
    alternates: {
      canonical: `${SITE_URL}/${lang}/areas/${slug}`,
      languages: {
        th: `${SITE_URL}/th/areas/${slug}`,
        en: `${SITE_URL}/en/areas/${slug}`,
        "x-default": `${SITE_URL}/en/areas/${slug}`,
      },
    },
  };
}

export default async function AreaDetail({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isAreaLocale(lang)) notFound();
  const area = AREAS.find((a) => a.slug === slug);
  if (!area) notFound();

  const dict = await getDictionary(lang);
  const t = area[lang];
  const isThai = lang === "th";
  const featured = area.featuredServices
    .map((s) => SERVICES.find((x) => x.slug === s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const jsonLd = [
    breadcrumbSchema(lang, dict.nav.home, [[t.name, `/areas/${slug}`]]),
    faqSchema(t.faqs),
  ];

  return (
    <>
      <JsonLd nodes={jsonLd} />
      <PageHero
        title={t.name}
        subtitle={t.description}
        top={
          <Link href={`/${lang}/services`} className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white transition">
            <IconArrow className="w-4 h-4 rotate-180" /> {dict.common.allServices}
          </Link>
        }
      />

      <section className="section">
        <div className="container-x grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-start">
          <div className="grid gap-4 text-lg text-slate-600 leading-relaxed">
            <h2 className="text-2xl md:text-3xl font-bold text-ink">
              {isThai ? `บริการทำความสะอาดและแม่บ้านรายสัปดาห์ย่าน${t.name}` : `Cleaning & Weekly Maid Service in ${t.name}`}
            </h2>
            {t.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="grid gap-4">
            <div className="card p-6 border border-sky-200/80 bg-sky-50/50">
              <div className="flex items-center gap-2.5 font-bold text-ink">
                <IconPin className="w-5 h-5 text-sky-600 shrink-0" />
                <span>{isThai ? "พื้นที่และอาคารที่ครอบคลุม" : "Buildings & Coverage"}</span>
              </div>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{t.buildings}</p>
            </div>
            <div className="card p-6 border border-slate-200/90">
              <div className="font-bold text-ink">{isThai ? "การเดินทางและค่าเดินทาง" : "Dispatch & Transport"}</div>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{t.travel}</p>
            </div>
          </div>
        </div>
      </section>

      <QuickQuoteEstimator lang={lang} defaultProperty="condo" defaultFocus="weekly" area={t.name} />

      <section className="section bg-slate-50 border-y border-slate-100">
        <div className="container-x">
          <SectionHeader
            eyebrow={t.name}
            title={isThai ? "บริการยอดนิยมในย่านนี้" : "Popular Services in This Area"}
          />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((s) => {
              const sPrice = SERVICE_STARTING_PRICES[s.slug];
              return (
                <Link key={s.slug} href={`/${lang}/services/${s.slug}`} className="group card card-hover overflow-hidden bg-white">
                  <div className="relative aspect-[4/3] overflow-hidden bg-sky-50">
                    <ServiceImage service={s} alt={s[lang].title} sizes="(min-width: 1024px) 270px, 50vw" className="group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-5">
                    <div className="font-bold text-ink">{s[lang].title}</div>
                    <p className="text-sm text-slate-600 mt-1.5 line-clamp-2">{s[lang].short}</p>
                    {sPrice && (
                      <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-baseline gap-1.5">
                        <span className="text-[11px] text-slate-400">{isThai ? "เริ่มต้น" : "From"}</span>
                        <span className="text-sm font-black text-sky-700">฿{sPrice.toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-start">
          <SectionHeader eyebrow={t.name} title={dict.faqPage.title} />
          <div className="grid gap-3">
            {t.faqs.map((f, i) => (
              <details key={f.q} className="group card px-6 py-5 open:border-sky-200 transition" open={i === 0}>
                <summary className="font-semibold text-ink cursor-pointer list-none flex justify-between items-center gap-4">
                  <h3>{f.q}</h3>
                  <span className="w-8 h-8 shrink-0 rounded-full bg-slate-100 text-slate-500 group-open:bg-sky-600 group-open:text-white group-open:rotate-45 transition flex items-center justify-center text-lg leading-none">+</span>
                </summary>
                <p className="text-slate-600 mt-3 leading-relaxed pr-10">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <HowItWorks dict={dict} className="bg-slate-50 border-t border-slate-100" />
      <CtaBand lang={lang} serviceTitle={isThai ? `ทำความสะอาดย่าน${t.name}` : `Cleaning in ${t.name}`} />
    </>
  );
}
