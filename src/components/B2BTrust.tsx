import type { Locale } from "@/lib/site";
import { RATE_TEXT } from "@/lib/rates";
import { IconCheckCircle, IconShield } from "./icons";
import Reveal from "./Reveal";

export default function B2BTrust({ lang }: { lang: Locale }) {
  const isThai = lang === "th";
  const benefits = RATE_TEXT[lang].benefits;
  const items = isThai
    ? [
        "ออกใบเสนอราคา ใบเสร็จ และใบกำกับภาษีถูกต้องสำหรับนิติบุคคล",
        benefits[2] ?? "ทีมแม่บ้านชุดเดิมเมื่อตารางเอื้ออำนวย",
        benefits[3] ?? "รวมอุปกรณ์และน้ำยาตามขอบเขตงานที่ตกลง",
        "แพ็กเกจรายสัปดาห์/รายเดือน ปรับตามพื้นที่คอนโดและออฟฟิศ",
      ]
    : [
        "Official quotations, receipts & tax invoices available for companies",
        benefits[2] ?? "The same cleaning team whenever scheduling allows",
        benefits[3] ?? "Equipment and supplies included in the agreed scope",
        "Flexible weekly & monthly plans tailored to condos and offices",
      ];

  return (
    <section className="container-x py-10">
      <Reveal>
        <div className="rounded-2xl border border-sky-200/80 bg-sky-50/60 p-6 md:p-8">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
              <IconShield className="w-5 h-5" />
            </span>
            <h2 className="text-xl md:text-2xl font-bold text-ink">
              {isThai ? "สำหรับลูกค้าบริษัท นิติบุคคลคอนโด และลูกค้าประจำ" : "For Companies, Condo Juristics & Regular Clients"}
            </h2>
          </div>
          <ul className="mt-5 grid sm:grid-cols-2 gap-3.5">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 card px-4 py-3.5 text-sm font-medium text-ink">
                <IconCheckCircle className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
