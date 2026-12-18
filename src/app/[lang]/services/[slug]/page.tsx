import WhatWeClean from "@/components/WhatWeClean";
import PageHero from "@/components/PageHero";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LINE_URL, LOCALES, LOCALE_META, PHONE_DISPLAY, PHONE_LINK, SERVICE_STARTING_PRICES, SITE_URL, pageMeta, toLocale } from "@/lib/site";
import RateDetails, { RATE_SLUGS } from "@/components/RateDetails";
import { RATE_TEXT } from "@/lib/rates";
import { BUSINESS_ID, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { serviceFaqs } from "@/lib/serviceFaq";
import JsonLd from "@/components/JsonLd";
import SectionHeader from "@/components/SectionHeader";
import { getDictionary } from "@/dictionaries";
import { SERVICES } from "@/data";
import CtaBand from "@/components/CtaBand";
import HowItWorks from "@/components/HowItWorks";
import GuaranteeSection from "@/components/GuaranteeSection";
import { channelHref, messengerHref } from "@/lib/channels";
import { contactMessage } from "@/lib/quote";
import TrackedLink from "@/components/TrackedLink";
import AreasSection from "@/components/AreasSection";
import QuickQuoteEstimator from "@/components/QuickQuoteEstimator";
import B2BTrust from "@/components/B2BTrust";
import Reveal from "@/components/Reveal";
import ServiceImage from "@/components/ServiceImage";
import { IconArrow, IconCalendar, IconChat, IconCheckCircle, IconMessenger, IconPhone, IconShield, SERVICE_ICONS } from "@/components/icons";
import type { Metadata } from "next";

// Services where the "details we take care of" checklist applies.
const CHECKLIST_SERVICES = ["house-cleaning", "condo-cleaning", "deep-cleaning", "move-in-move-out", "airbnb-turnover"];

const CONTEXTUAL_SERVICE_LINKS: Record<string, string[]> = {
  "weekly-cleaning": ["house-cleaning", "condo-cleaning"],
  "deep-cleaning": ["after-renovation", "condo-cleaning"],
  "air-condition-services": ["house-cleaning", "condo-cleaning"],
  "junk-removal": ["move-in-move-out", "deep-cleaning"],
};

export function generateStaticParams() {
  const out: { lang: string; slug: string }[] = [];
  for (const l of LOCALES) for (const s of SERVICES) out.push({ lang: l, slug: s.slug });
  return out;
}

const SERVICE_META_OVERRIDES: Partial<Record<string, Record<string, { title: string; description: string }>>> = {
  en: {
    "condo-cleaning": {
      title: "Condo Cleaning in Bangkok | Basic & Deep Cleaning",
      description:
        "Choose routine or deep cleaning for your Bangkok condo. Send your room size or photos on LINE for a quote from Smile Clean Thailand.",
    },
    "deep-cleaning": {
      title: "Deep Cleaning in Bangkok from ฿1,300 | Smile Clean",
      description:
        "Get a thorough clean for kitchens, bathrooms, tile grout and hard-to-reach areas. Ideal for a first clean or after tenants move out.",
    },
    "weekly-cleaning": {
      title: "Weekly Cleaning in Bangkok from ฿280/hour | Smile Clean",
      description:
        "Book weekly cleaning for a Bangkok condo, office, gym or restaurant. Rates start at ฿280 per cleaner per hour, with a 3-hour minimum per visit.",
    },
    "office-cleaning": {
      title: "Office Cleaning in Bangkok from ฿1,500 | Smile Clean",
      description:
        "Reliable weekly and monthly office cleaning in Bangkok. Official quotations, receipts & tax invoices available. Message on LINE or WhatsApp.",
    },
    "junk-removal": {
      title: "Junk Removal in Bangkok | Furniture & Clutter Pickup",
      description:
        "Clear unwanted furniture, household junk and clutter in Bangkok. Contact Smile Clean on LINE to discuss the items and request an estimate.",
    },
    "air-condition-services": {
      title: "Air Conditioner Cleaning in Bangkok | Smile Clean",
      description:
        "Book air conditioner cleaning, maintenance and minor repairs in Bangkok. We take care around nearby furniture and explain any parts needed on site.",
    },
  },
  th: {
    "weekly-cleaning": {
      title: "แม่บ้านรายสัปดาห์ คอนโด ออฟฟิศ ฿280/ชม. | Smile Clean",
      description:
        "แม่บ้านรายสัปดาห์สำหรับคอนโดและออฟฟิศกรุงเทพฯ เริ่ม ฿280/ชม. (ขั้นต่ำ 3 ชม. ฿840) ไม่ต้องโหลดแอป จองผ่าน LINE ออกใบกำกับภาษีได้",
    },
    "condo-cleaning": {
      title: "ทำความสะอาดคอนโด กรุงเทพฯ เริ่มต้น ฿1,000 | Smile Clean",
      description:
        "ทำความสะอาดคอนโดกรุงเทพฯ 25–50 ตร.ม. เริ่ม ฿1,000 ไม่ต้องโหลดแอป รวมอุปกรณ์และน้ำยา ฟรีค่าเดินทาง 8 กม. จองผ่าน LINE",
    },
    "office-cleaning": {
      title: "รับทำความสะอาดออฟฟิศ สำนักงาน กรุงเทพฯ | Smile Clean",
      description:
        "ทำความสะอาดออฟฟิศและสำนักงานกรุงเทพฯ รายสัปดาห์/รายเดือน เริ่ม ฿1,500 ออกใบเสนอราคาและใบกำกับภาษีได้ จองผ่าน LINE",
    },
    "house-cleaning": {
      title: "ทำความสะอาดบ้าน กรุงเทพฯ เริ่มต้น ฿1,100 | Smile Clean",
      description:
        "บริการทำความสะอาดบ้านในกรุงเทพฯ โดยทีมงานมืออาชีพ ไม่ต้องโหลดแอป พร้อมอุปกรณ์และน้ำยาครบชุด จองผ่าน LINE",
    },
    "move-in-move-out": {
      title: "ทำความสะอาดก่อนย้ายเข้า-ย้ายออก กรุงเทพฯ | Smile Clean",
      description:
        "ทำความสะอาดคอนโดและบ้านก่อนย้ายเข้า-ย้ายออกในกรุงเทพฯ เริ่ม ฿1,400 เก็บงานละเอียดพร้อมส่งมอบห้องคืนมัดจำ จองผ่าน LINE",
    },
    "after-renovation": {
      title: "ทำความสะอาดหลังรีโนเวท เก็บฝุ่นปูน กรุงเทพฯ | Smile Clean",
      description:
        "ทำความสะอาดหลังรีโนเวทและก่อสร้างในกรุงเทพฯ เริ่ม ฿2,000 ขจัดฝุ่นปูน คราบสี และร่องยาแนว จองผ่าน LINE",
    },
    "deep-cleaning": {
      title: "Big Cleaning กรุงเทพฯ เริ่ม ฿1,300 | Smile Clean",
      description:
        "บริการทำความสะอาดใหญ่ในกรุงเทพฯ เน้นห้องน้ำ ห้องครัว ยาแนว และคราบฝังลึก เริ่ม ฿1,300 ไม่ต้องโหลดแอป จองผ่าน LINE",
    },
    "upholstery-cleaning": {
      title: "ซักโซฟา ฿1,100 & ซักที่นอน ฿1,500 กรุงเทพฯ | Smile Clean",
      description:
        "ซักโซฟา (2 ที่นั่ง ฿1,100 / L-Shaped ฿1,800) และซักที่นอนกำจัดไรฝุ่น (Queen ฿1,500 / King ฿1,800) ด้วยเครื่อง Kärcher Puzzi จองผ่าน LINE",
    },
    "balcony-cleaning": {
      title: "ล้างระเบียง ขจัดมูลนก ฿1,400 & ตาข่ายกันนก | Smile Clean",
      description:
        "ล้างระเบียงคอนโด ขจัดมูลนกฆ่าเชื้อ เริ่ม ฿1,400 และติดตั้งตาข่ายกันนกพิราบถาวร เริ่ม ฿2,000 ในกรุงเทพฯ จองผ่าน LINE",
    },
    "airbnb-turnover": {
      title: "ทำความสะอาดห้อง Airbnb กรุงเทพฯ ฿850 | Smile Clean",
      description:
        "บริการทำความสะอาดห้องพัก Airbnb กรุงเทพฯ เปลี่ยนผ้าปู เก็บงานไวตรงเวลา เริ่ม ฿850 พร้อมส่งรูปตรวจงานทาง LINE",
    },
    "air-condition-services": {
      title: "ล้างแอร์กรุงเทพฯ เริ่ม ฿800 พร้อมบริการซ่อม | Smile Clean",
      description:
        "บริการล้างแอร์ บำรุงรักษา และซ่อมแอร์เล็กน้อยในกรุงเทพฯ เริ่ม ฿800 ดูแลเฟอร์นิเจอร์รอบข้าง จองผ่าน LINE",
    },
    "junk-removal": {
      title: "ขนย้ายขยะและเฟอร์นิเจอร์เก่า กรุงเทพฯ | Smile Clean",
      description:
        "บริการขนย้ายเฟอร์นิเจอร์เก่า ของไม่ใช้ และขยะในกรุงเทพฯ เริ่ม ฿1,500 ส่งรายละเอียดหรือรูปทาง LINE เพื่อประเมินราคา",
    },
  },
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return {};
  const locale = toLocale(lang);
  const t = s[locale];
  const dict = await getDictionary(locale);
  const override = SERVICE_META_OVERRIDES[locale]?.[slug];
  const title = override?.title ?? dict.meta.serviceTitle.replace("{service}", t.title);
  const description = override?.description ?? `${t.short} ${t.body[0]}`;
  const meta = pageMeta(locale, `/services/${slug}`, title, description);
  return {
    ...meta,
    ...(override ? { title: { absolute: override.title } } : {}),
    openGraph: { ...meta.openGraph, title: override?.title ?? `${t.title} — ${dict.meta.siteTitle}` },
  };
}

export default async function ServiceDetail({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const locale = toLocale(lang);
  const dict = await getDictionary(locale);
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  const t = s[locale];
  const Icon = SERVICE_ICONS[s.icon] ?? SERVICE_ICONS.house;
  const price = SERVICE_STARTING_PRICES[slug];
  const hasRates = RATE_SLUGS.includes(slug);
  const faqs = serviceFaqs(s, locale, dict);
  const jsonLd = [
    {
      "@type": "Service",
      "@id": `${SITE_URL}/${locale}/services/${slug}#service`,
      name: t.title,
      serviceType: s.en.title,
      description: `${t.short} ${t.body.join(" ")}`,
      url: `${SITE_URL}/${locale}/services/${slug}`,
      image: `${SITE_URL}${s.image}`,
      provider: { "@id": BUSINESS_ID },
      areaServed: { "@type": "City", name: "Bangkok" },
      availableChannel: { "@type": "ServiceChannel", serviceUrl: LINE_URL, servicePhone: PHONE_DISPLAY },
      inLanguage: LOCALE_META[locale].htmlLang,
    },
    breadcrumbSchema(locale, dict.nav.home, [
      [dict.nav.services, "/services"],
      [t.title, `/services/${slug}`],
    ]),
    faqSchema(faqs),
  ];
  const related = SERVICES.filter((x) => x.slug !== slug).slice(0, 4);
  return (
    <>
      <JsonLd nodes={jsonLd} />
      <PageHero
        title={t.title}
        subtitle={t.short}
        top={
          <Link href={`/${locale}/services`} className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white transition">
          <IconArrow className="w-4 h-4 rotate-180" /> {dict.common.allServices}
        </Link>
        }
      />
      {(slug === "weekly-cleaning" || slug === "office-cleaning") && (
        <QuickQuoteEstimator
          lang={locale}
          defaultProperty={slug === "office-cleaning" ? "office" : "condo"}
          defaultFocus="weekly"
        />
      )}
      <section className="section">
        <div className="container-x grid lg:grid-cols-[1fr_22rem] gap-10 items-start">
          <div>
            <Reveal>
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 bg-sky-50">
                <ServiceImage service={s} alt={t.title} sizes="(min-width: 1024px) 740px, 100vw" priority />
              </div>
            </Reveal>
            <div className="mt-8 grid gap-4 text-lg text-slate-600 leading-relaxed">
              {t.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {(locale === "en" || locale === "th") && CONTEXTUAL_SERVICE_LINKS[slug] && (
              <nav aria-label={locale === "th" ? "บริการที่เกี่ยวข้อง" : "Related services"} className="mt-8 rounded-2xl border border-sky-100 bg-sky-50/70 p-5">
                <h2 className="font-bold text-ink">{locale === "th" ? "บริการที่เกี่ยวข้อง" : "Related services"}</h2>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  {CONTEXTUAL_SERVICE_LINKS[slug].map((relatedSlug) => {
                    const relatedService = SERVICES.find((service) => service.slug === relatedSlug);
                    if (!relatedService) return null;
                    return (
                      <li key={relatedSlug}>
                        <Link href={`/${locale}/services/${relatedSlug}`} className="font-semibold text-sky-700 underline underline-offset-4 hover:text-sky-900">
                          {relatedService[locale].title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            )}
          </div>
          <aside className="lg:sticky lg:top-36 grid gap-4">
            <div className="card p-7">
              {price && (
                <div className="mb-5 rounded-2xl bg-sky-50 p-4 border border-sky-100 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="text-xs text-slate-500 font-medium">{locale === "th" ? "เริ่มต้น" : "From"}</span>
                  <span className="text-3xl font-black text-sky-700 tracking-tight">฿{price.toLocaleString()}</span>
                  {slug === "weekly-cleaning" && (
                    <span className="basis-full -mt-1 text-xs leading-relaxed text-slate-600">
                      {locale === "th"
                        ? "ต่อครั้ง (แม่บ้าน 1 คน 3 ชั่วโมง) · เริ่มต้น ฿280/คน/ชั่วโมง"
                        : "per visit (1 cleaner, 3 hours) · from ฿280 per cleaner per hour"}
                    </span>
                  )}
                </div>
              )}
              {hasRates && (
                <a href="#rates" className="-mt-2 mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:underline">
                  {RATE_TEXT[locale].priceList} <IconArrow className="w-3.5 h-3.5 rotate-90" />
                </a>
              )}
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </span>
                <div className="font-bold text-ink">{dict.common.whatsIncluded}</div>
              </div>
              <ul className="mt-5 grid gap-3 text-ink">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-2.5 items-center">
                    <IconCheckCircle className="w-5 h-5 text-sky-600 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-7 grid gap-2.5">
                <Link href={`/${locale}/booking?service=${slug}`} className="btn btn-primary">
                  <IconCalendar className="w-4 h-4" /> {dict.booking.ctaService}
                </Link>
                <TrackedLink
                  href={channelHref("line", contactMessage(locale, t.title), "")}
                  action="click_line"
                  category="service_sidebar"
                  label={slug}
                  className="btn btn-line"
                >
                  <IconChat className="w-4 h-4" />
                  {locale === "th" && slug === "weekly-cleaning" ? "ขอราคาแม่บ้านรายสัปดาห์ทาง LINE" : dict.hero.ctaLine}
                </TrackedLink>
                <TrackedLink
                  href={messengerHref(contactMessage(locale, t.title))}
                  action="click_messenger"
                  category="service_sidebar"
                  label={slug}
                  className="btn bg-[#0084FF] hover:bg-[#0073e6] text-white"
                >
                  <IconMessenger className="w-4 h-4" />
                  Messenger
                </TrackedLink>
                <a href={PHONE_LINK} className="btn btn-outline">
                  <IconPhone className="w-4 h-4" /> {PHONE_DISPLAY}
                </a>
              </div>
            </div>
            <a href="#guarantee" className="card card-hover p-5 flex items-center gap-4">
              <span className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                <IconShield className="w-5 h-5" />
              </span>
              <span className="text-sm font-semibold text-ink">{dict.guarantee.title}</span>
            </a>
          </aside>
        </div>
      </section>
      <RateDetails slug={slug} locale={locale} />
      {(slug === "weekly-cleaning" || slug === "office-cleaning") && <B2BTrust lang={locale} />}
      {locale === "th" && slug === "weekly-cleaning" && (
        <AreasSection dict={dict} lang={locale} className="bg-slate-50 border-y border-slate-100" />
      )}
      <section className={`section ${hasRates ? "" : "bg-slate-50 border-y border-slate-100"}`}>
        <div className="container-x grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-start">
          <SectionHeader eyebrow={t.title} title={dict.faqPage.title} />
          <div className="grid gap-3">
            {faqs.map((f, i) => (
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
      <section className="section">
        <div className="container-x">
          <SectionHeader
            title={dict.related}
            action={
              <Link href={`/${locale}/services`} className="btn btn-outline">
                {dict.common.allServices} <IconArrow className="w-4 h-4" />
              </Link>
            }
          />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((r) => {
              const rPrice = SERVICE_STARTING_PRICES[r.slug];
              return (
                <Link key={r.slug} href={`/${locale}/services/${r.slug}`} className="group card card-hover overflow-hidden">
                  <div className="relative aspect-[4/3] overflow-hidden bg-sky-50">
                    <ServiceImage service={r} alt={r[locale].title} sizes="(min-width: 1024px) 270px, 50vw" className="group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-5">
                    <div className="font-bold text-ink">{r[locale].title}</div>
                    <p className="text-sm text-slate-600 mt-1.5 line-clamp-2">{r[locale].short}</p>
                    {rPrice && (
                      <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-baseline gap-1.5">
                        <span className="text-[11px] text-slate-400">{locale === "th" ? "เริ่มต้น" : "From"}</span>
                        <span className="text-sm font-black text-sky-700">฿{rPrice.toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      {CHECKLIST_SERVICES.includes(slug) && <WhatWeClean dict={dict} />}
      <HowItWorks dict={dict} className="bg-slate-50 border-t border-slate-100" />
      <GuaranteeSection dict={dict} />
      <CtaBand lang={locale} serviceTitle={t.title} />
    </>
  );
}
