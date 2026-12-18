export type AreaText = {
  name: string;
  title: string;
  description: string;
  intro: string[];
  buildings: string;
  travel: string;
  faqs: { q: string; a: string }[];
};

export type Area = {
  slug: string;
  aliases: string[];
  featuredServices: string[];
  th: AreaText;
  en: AreaText;
};

export const AREA_LOCALES = ["th", "en"] as const;
export type AreaLocale = (typeof AREA_LOCALES)[number];

export const UNMAPPED_AREAS: readonly string[] = [];

export const AREAS: Area[] = [
  {
    slug: "sukhumvit-asok-phrom-phong",
    aliases: ["Sukhumvit", "สุขุมวิท", "Asok", "อโศก", "Phrom Phong", "พร้อมพงษ์"],
    featuredServices: ["weekly-cleaning", "condo-cleaning", "office-cleaning", "move-in-move-out"],
    th: {
      name: "สุขุมวิท – อโศก – พร้อมพงษ์",
      title: "แม่บ้านรายสัปดาห์ คอนโด สุขุมวิท อโศก | Smile Clean",
      description:
        "บริการแม่บ้านรายสัปดาห์ ทำความสะอาดคอนโดและออฟฟิศย่านสุขุมวิท อโศก พร้อมพงษ์ เริ่มต้น ฿280/ชม. รวมอุปกรณ์และน้ำยา จองคิวผ่าน LINE",
      intro: [
        "ย่านสุขุมวิทตอนกลางตั้งแต่อโศกถึงพร้อมพงษ์เป็นโซนที่มีทั้งคอนโดมิเนียม High-rise และอาคารสำนักงานหนาแน่น ทีมแม่บ้านของเราคุ้นเคยกับการลงทะเบียนเข้าอาคาร การใช้ลิฟต์ขนของ และการดูแลพื้นผิววัสดุคอนโดระดับพรีเมียม",
        "เหมาะสำหรับทั้งผู้อยู่อาศัยที่ต้องการแม่บ้านรายสัปดาห์ดูแลห้องชุดเป็นประจำ และออฟฟิศที่ต้องการรอบทำความสะอาดสม่ำเสมอพร้อมออกใบเสนอราคาและใบกำกับภาษี",
      ],
      buildings: "ครอบคลุมคอนโด High-rise รอบ BTS อโศก – พร้อมพงษ์ – นานา และอาคารสำนักงานตามแนวถนนสุขุมวิท",
      travel: "เดินทางจากฐานอ่อนนุชตามแนวถนนสุขุมวิทและ BTS ได้สะดวก ค่าเดินทางคิดตามระยะทางจริงจาก Google Maps (ฟรีภายใน 8 กม.)",
      faqs: [
        { q: "มีค่าเดินทางไหมถ้าอยู่ย่านสุขุมวิท อโศก หรือพร้อมพงษ์?", a: "คิดค่าเดินทางตามระยะทางขับรถใน Google Maps จากฐานอ่อนนุช โดยฟรีค่าเดินทางภายใน 8 กม. และแจ้งยอดชัดเจนก่อนยืนยันคิว" },
        { q: "รับแม่บ้านรายสัปดาห์สำหรับออฟฟิศในย่านอโศกไหม?", a: "รับครับ อัตราแม่บ้านรายสัปดาห์สำหรับออฟฟิศเริ่มต้น ฿300/คน/ชม. ขั้นต่ำ 3 ชั่วโมง พร้อมออกใบเสนอราคาและใบกำกับภาษี" },
        { q: "ต้องเตรียมอุปกรณ์หรือน้ำยาไว้ให้แม่บ้านไหม?", a: "ไม่ต้องครับ ทีมงานเตรียมอุปกรณ์และน้ำยาทำความสะอาดครบชุดไปให้ตามขอบเขตงานที่ตกลง" },
      ],
    },
    en: {
      name: "Sukhumvit – Asok – Phrom Phong",
      title: "Weekly Maid & Condo Cleaning Sukhumvit Asok | Smile Clean",
      description:
        "Book weekly maid service, condo cleaning and office cleaning around Sukhumvit, Asok and Phrom Phong. From ฿280/hr with supplies included.",
      intro: [
        "Central Sukhumvit from Asok to Phrom Phong combines high-rise residences with busy office towers. Our cleaners are familiar with condo juristic check-in, service elevators and delicate stone or wood finishes.",
        "Whether you need a consistent weekly maid for your condo or regular office upkeep with official invoicing, we bring all supplies and equipment.",
      ],
      buildings: "Covers condos and serviced residences near BTS Asok, Phrom Phong and Nana plus Sukhumvit office towers.",
      travel: "Direct access along Sukhumvit Road from our On Nut base; transport is calculated by Google Maps driving distance (free within 8 km).",
      faqs: [
        { q: "Is there a transport fee for Sukhumvit, Asok or Phrom Phong?", a: "Transport follows Google Maps driving distance from our On Nut base (free within 8 km) and is confirmed upfront before booking." },
        { q: "Do you handle weekly office cleaning around Asok?", a: "Yes. Weekly office rates start at ฿300/cleaner/hr (3-hour minimum) with quotations, receipts and tax invoices available." },
        { q: "Do I need to provide cleaning supplies?", a: "No. Our team brings standard equipment and cleaning solutions for the agreed scope." },
      ],
    },
  },
  {
    slug: "thong-lo-ekkamai",
    aliases: ["Thong Lo", "ทองหล่อ", "Ekkamai", "เอกมัย"],
    featuredServices: ["weekly-cleaning", "condo-cleaning", "deep-cleaning", "after-renovation"],
    th: {
      name: "ทองหล่อ – เอกมัย",
      title: "แม่บ้านรายสัปดาห์ คอนโด ทองหล่อ เอกมัย | Smile Clean",
      description:
        "บริการแม่บ้านรายสัปดาห์ ล้างคอนโดและบิ๊กคลีนนิ่งย่านทองหล่อ เอกมัย เริ่มต้น ฿280/ชม. ทีมประจำเข้าซอยสะดวก จองผ่าน LINE",
      intro: [
        "โซนทองหล่อและเอกมัยมีทั้งคอนโดมิเนียมครอบครัว พื้นที่สัตว์เลี้ยงอยู่ได้ และโฮมออฟฟิศในซอยย่อยหลายจุด ทีมของเราจัดคิวเข้าบริการได้ทั้งวันธรรมดาและเสาร์-อาทิตย์",
        "สำหรับห้องชุดขนาดใหญ่หรือคอนโดที่ต้องการความสม่ำเสมอ สามารถจองแม่บ้านรายสัปดาห์ 2 คนพร้อมกันในรอบ 3 ชั่วโมงเพื่อความรวดเร็วและประหยัดค่าบริการ",
      ],
      buildings: "ครอบคลุมซอยทองหล่อ (สุขุมวิท 55), เอกมัย (สุขุมวิท 63), ปรีดีพนมยงค์ และโครงการรอบ BTS ทองหล่อ – เอกมัย",
      travel: "อยู่ใกล้ฐานอ่อนนุชมาก เดินทางเข้าทางสุขุมวิทหรือเพชรบุรีตัดใหม่ได้ไว ค่าเดินทางคิดตามระยะทางจริง (ฟรีภายใน 8 กม.)",
      faqs: [
        { q: "อยู่ซอยทองหล่อหรือเอกมัยต้องจ่ายค่าเดินทางเพิ่มไหม?", a: "ระยะทางจากฐานอ่อนนุชมาทองหล่อ-เอกมัยมักอยู่ในช่วงฟรีค่าเดินทางหรือเรทเริ่มต้นตาม Google Maps ทีมงานเช็กและแจ้งก่อนยืนยันคิวทุกครั้ง" },
        { q: "จองแม่บ้าน 2 คนรายสัปดาห์ได้ไหม?", a: "ได้ครับ หากจองแม่บ้าน 2 คนในรอบ 3 ชั่วโมงเดียวกัน มีส่วนลดพิเศษ ฿30 ต่อรอบ" },
        { q: "รับทำความสะอาดก่อนส่งมอบห้องหรือหลังรีโนเวทในทองหล่อไหม?", a: "รับครับ มีทั้งบริการ Deep Cleaning และ After-Renovation พร้อมเช็กลิสต์ละเอียด" },
      ],
    },
    en: {
      name: "Thong Lo – Ekkamai",
      title: "Weekly Maid & Condo Cleaning Thong Lo Ekkamai | Smile Clean",
      description:
        "Reliable weekly maid, condo cleaning and deep cleaning in Thong Lo and Ekkamai from ฿280/hr. Supplies included, fast booking via WhatsApp or LINE.",
      intro: [
        "Thong Lo and Ekkamai feature spacious family condos, pet-friendly residences and boutique studios. We schedule weekday and weekend visits with consistent team assignment where possible.",
        "For larger 2-bedroom layouts, booking 2 cleaners for a 3-hour weekly visit gets everything done faster with our pair discount.",
      ],
      buildings: "Covers Sukhumvit 55 (Thong Lo), Sukhumvit 63 (Ekkamai), Pridi Banomyong and nearby residences.",
      travel: "Close to our On Nut base via Sukhumvit or Phetchaburi; transport is based on Google Maps distance (free within 8 km).",
      faqs: [
        { q: "How much is transport to Thong Lo or Ekkamai?", a: "Most addresses in Thong Lo and Ekkamai fall within or near our 8 km free-transport radius from On Nut; we confirm the exact distance upfront." },
        { q: "Can I book 2 cleaners for a larger Thong Lo condo?", a: "Yes — booking 2 cleaners for the same 3-hour weekly visit includes a ฿30 pair discount." },
        { q: "Do you offer move-out and deep cleaning in Ekkamai?", a: "Yes, we provide both Move-In/Move-Out and Deep Cleaning packages." },
      ],
    },
  },
  {
    slug: "on-nut-phra-khanong",
    aliases: ["On Nut", "อ่อนนุช", "Phra Khanong", "พระโขนง"],
    featuredServices: ["weekly-cleaning", "condo-cleaning", "office-cleaning", "air-condition-services"],
    th: {
      name: "อ่อนนุช – พระโขนง",
      title: "แม่บ้านรายสัปดาห์ คอนโด อ่อนนุช พระโขนง | Smile Clean",
      description:
        "บริการแม่บ้านรายสัปดาห์และทำความสะอาดคอนโดย่านอ่อนนุช พระโขนง ใกล้ฐานทีมงาน ฟรีค่าเดินทางภายใน 8 กม. เริ่มต้น ฿280/ชม.",
      intro: [
        "สำนักงานและฐานปฏิบัติการของ Smile Clean ตั้งอยู่ในซอยอ่อนนุช 10 ทำให้ย่านอ่อนนุชและพระโขนงเป็นโซนที่เราจัดคิวเข้าบริการได้เร็วที่สุดและมักอยู่ในระยะฟรีค่าเดินทาง 8 กม.",
        "เหมาะทั้งสำหรับคอนโดแนว BTS อ่อนนุช – พระโขนง หมู่บ้านในซอยอ่อนนุช และโฮมออฟฟิศที่ต้องการแม่บ้านรายสัปดาห์หรือบริการล้างแอร์ครบวงจร",
      ],
      buildings: "ครอบคลุมคอนโดรอบ BTS อ่อนนุช – พระโขนง, ซอยอ่อนนุช (สุขุมวิท 77), สุขุมวิท 50 และพื้นที่ใกล้เคียง",
      travel: "ใกล้ฐานตั้งต้นซอยอ่อนนุช 10 ที่สุด จึงแทบทั้งหมดอยู่ในระยะฟรีค่าเดินทาง (0–8 กม.)",
      faqs: [
        { q: "อยู่ย่านอ่อนนุชหรือพระโขนงฟรีค่าเดินทางใช่ไหม?", a: "พื้นที่ส่วนใหญ่ในอ่อนนุชและพระโขนงอยู่ในระยะ 0–8 กม. จากซอยอ่อนนุช 10 จึงฟรีค่าเดินทางครับ" },
        { q: "จองคิวด่วนหรือจองรายสัปดาห์ย่านอ่อนนุชใช้เวลานานไหม?", a: "เนื่องจากใกล้ฐานทีมงาน สามารถจัดคิวได้ไวกว่าโซนอื่น ทัก LINE เช็กคิวว่างได้ทันที" },
        { q: "มีบริการล้างแอร์ควบคู่กับแม่บ้านรายสัปดาห์ไหม?", a: "มีครับ สามารถนัดหมายบริการล้างแอร์เริ่มต้น ฿800 ในย่านอ่อนนุช-พระโขนงได้เช่นกัน" },
      ],
    },
    en: {
      name: "On Nut – Phra Khanong",
      title: "Weekly Maid & Condo Cleaning On Nut Phra Khanong | Smile Clean",
      description:
        "Fast-dispatch weekly maid, condo cleaning and AC cleaning in On Nut and Phra Khanong. Free transport within 8 km of our On Nut base.",
      intro: [
        "Smile Clean is based on Soi On Nut 10, making On Nut and Phra Khanong our fastest-response zones — almost always within our 8 km free-transport radius.",
        "Ideal for BTS On Nut / Phra Khanong condos, townhouses along Sukhumvit 77 and local offices looking for reliable weekly cleaning.",
      ],
      buildings: "Covers condos along BTS On Nut and Phra Khanong, Sukhumvit 50, Sukhumvit 77 and nearby townhomes.",
      travel: "Closest zone to our Soi On Nut 10 base — most addresses qualify for free transportation (0–8 km).",
      faqs: [
        { q: "Is transport really free in On Nut and Phra Khanong?", a: "Most addresses in On Nut and Phra Khanong fall within 8 km of our Soi On Nut 10 base, where transportation is free." },
        { q: "Can I book weekly cleaning for a condo near BTS On Nut?", a: "Yes, weekly condo cleaning starts at ฿280/hr (3-hour minimum = ฿840/visit) with supplies included." },
        { q: "Do you also clean air conditioners in this area?", a: "Yes, AC cleaning starts from ฿800 and can be scheduled alongside your home visit." },
      ],
    },
  },
  {
    slug: "bang-na",
    aliases: ["Bang Na", "บางนา"],
    featuredServices: ["weekly-cleaning", "house-cleaning", "condo-cleaning", "office-cleaning"],
    th: {
      name: "บางนา",
      title: "แม่บ้านรายสัปดาห์ & ทำความสะอาดบ้าน คอนโด บางนา | Smile Clean",
      description:
        "บริการแม่บ้านรายสัปดาห์ ทำความสะอาดบ้านเดี่ยว คอนโด และออฟฟิศย่านบางนา – อุดมสุข – ศรีนครินทร์ เริ่มต้น ฿280/ชม. จองผ่าน LINE",
      intro: [
        "ย่านบางนามีทั้งคอนโดแนว BTS บางนา-อุดมสุข หมู่บ้านจัดสรร และอาคารสำนักงานขนาดกลาง-ใหญ่ริมถนนบางนา-ตราด ทีมของเรารองรับทั้งงานดูแลบ้านรายสัปดาห์และ Big Cleaning",
        "สำหรับบ้านเดี่ยวหรือทาวน์โฮมที่ต้องการแม่บ้านเข้าประจำทุกสัปดาห์ สามารถเลือกจำนวนชั่วโมง (3–6 ชม.) หรือทีม 2 คนให้เหมาะกับขนาดพื้นที่ได้",
      ],
      buildings: "ครอบคลุมถนนบางนา-ตราด, แยกบางนา, อุดมสุข, ลาซาล, แบริ่ง และอาคารสำนักงานโซนบางนา",
      travel: "วิ่งตรงจากอ่อนนุชออกสุขุมวิทหรือศรีนครินทร์สู่บางนาได้สะดวก ค่าเดินทางคิดตามระยะทาง Google Maps (ฟรีภายใน 8 กม.)",
      faqs: [
        { q: "รับทำความสะอาดบ้านเดี่ยวรายสัปดาห์แถวบางนาไหม?", a: "รับครับ สามารถเลือกจอง 3–6 ชั่วโมงต่อครั้ง หรือจัดทีม 2 คนสำหรับบ้านหลังใหญ่ ทัก LINE เพื่อประเมินเวลาที่เหมาะสมได้" },
        { q: "อาคารสำนักงานย่านบางนา-ตราดขอใบเสนอราคาได้ไหม?", a: "ได้ครับ ทีมงานออกใบเสนอราคา ใบเสร็จ และใบกำกับภาษีสำหรับบริษัทในย่านบางนาได้ครบ" },
        { q: "ค่าเดินทางมาบางนาคิดอย่างไร?", a: "คิดตามระยะทางขับรถใน Google Maps จากฐานอ่อนนุช (ฟรีภายใน 8 กม. สูงสุด 15 กม.) และแจ้งยอดก่อนเริ่มงาน" },
      ],
    },
    en: {
      name: "Bang Na",
      title: "Weekly Maid, House & Condo Cleaning in Bang Na | Smile Clean",
      description:
        "Book weekly maid service, house cleaning and office cleaning in Bang Na, Udom Suk and Bearing. Supplies included, from ฿280/hr.",
      intro: [
        "Bang Na blends BTS-side condos with detached houses, gated communities and Bang Na-Trad office buildings. We serve both residential homes and commercial offices across the zone.",
        "Homeowners can pick 3 to 6 hours per weekly visit or book 2 cleaners for larger multi-storey homes.",
      ],
      buildings: "Covers Bang Na-Trad, BTS Bang Na / Udom Suk, Lasalle, Bearing and nearby office complexes.",
      travel: "Accessible directly from On Nut via Sukhumvit or Srinakarin; transport follows Google Maps distance (free within 8 km).",
      faqs: [
        { q: "Do you offer weekly cleaning for houses in Bang Na?", a: "Yes. We can estimate the right hours (3–6 hrs) or a 2-cleaner team based on your home size." },
        { q: "Can offices along Bang Na-Trad get corporate billing?", a: "Yes, we provide official quotations, receipts and tax invoices for companies." },
        { q: "What is the maximum service distance?", a: "Our standard service radius is up to 15 km from On Nut (free within 8 km)." },
      ],
    },
  },
  {
    slug: "sathorn-silom",
    aliases: ["Sathorn", "สาทร", "Silom", "สีลม"],
    featuredServices: ["weekly-cleaning", "office-cleaning", "condo-cleaning", "deep-cleaning"],
    th: {
      name: "สาทร – สีลม",
      title: "แม่บ้านรายสัปดาห์ ออฟฟิศ & คอนโด สาทร สีลม | Smile Clean",
      description:
        "บริการแม่บ้านรายสัปดาห์ทำความสะอาดออฟฟิศ สำนักงาน และคอนโดย่านสาทร สีลม เริ่มต้น ฿300/ชม. ออกใบกำกับภาษีได้ จองผ่าน LINE",
      intro: [
        "สาทรและสีลมเป็นย่านธุรกิจหลักที่มีอาคารสำนักงาน บริษัทเอกชน และคอนโดมิเนียมใกล้ BTS/MRT จำนวนมาก ทีมแม่บ้านของเราพร้อมเข้าบริการตามรอบรายสัปดาห์หรือรายเดือน",
        "สำหรับลูกค้าบริษัทในย่านสาทร-สีลม เรามีเอกสารใบเสนอราคา ใบเสร็จ และใบกำกับภาษีถูกต้อง พร้อมเช็กลิสต์ดูแลโต๊ะทำงาน ห้องประชุม แพนทรี และห้องน้ำ",
      ],
      buildings: "ครอบคลุมอาคารสำนักงานและคอนโดตามแนวถนนสาทรเหนือ-ใต้, สีลม, ช่องนนทรี, ศาลาแดง และสุรศักดิ์",
      travel: "เดินทางจากอ่อนนุชผ่านทางด่วนหรือพระราม 4 สู่สาทร-สีลม ค่าเดินทางตามระยะทาง Google Maps (ค่าทางด่วน/ที่จอดรถคิดตามจริงหากมี)",
      faqs: [
        { q: "รับทำความสะอาดออฟฟิศรายสัปดาห์ในสาทร-สีลมไหม?", a: "รับครับ อัตราแม่บ้านรายสัปดาห์สำหรับออฟฟิศเริ่มต้น ฿300/คน/ชม. ขั้นต่ำ 3 ชั่วโมง พร้อมออกใบกำกับภาษี" },
        { q: "เข้าทำความสะอาดช่วงนอกเวลาทำงานหรือเสาร์-อาทิตย์ได้ไหม?", a: "สามารถนัดหมายรอบเวลาตามตารางที่อาคารอนุญาตได้ ทัก LINE เพื่อเช็กคิวและเงื่อนไขอาคาร" },
        { q: "มีบริการทำความสะอาดคอนโดในย่านสาทร-สีลมด้วยไหม?", a: "มีครับ ทั้งแม่บ้านรายสัปดาห์เริ่มต้น ฿280/ชม. และทำความสะอาดรายครั้ง/บิ๊กคลีนนิ่ง" },
      ],
    },
    en: {
      name: "Sathorn – Silom",
      title: "Weekly Office & Condo Cleaning in Sathorn & Silom | Smile Clean",
      description:
        "Weekly office cleaning and condo maid service in Sathorn and Silom. Tax invoices available for companies. Book via LINE or WhatsApp.",
      intro: [
        "Sathorn and Silom are Bangkok's core business districts with major office towers and executive condos. We provide dependable weekly cleaning for both corporate offices and private residences.",
        "Corporate clients receive official quotations, receipts and tax invoices alongside a clear scope covering desks, meeting rooms, pantries and restrooms.",
      ],
      buildings: "Covers Sathorn, Silom, Chong Nonsi, Sala Daeng and Surasak office towers and condominiums.",
      travel: "Connected from On Nut via Rama 4 or expressway; transport follows Google Maps distance (actual parking/toll fees apply if required).",
      faqs: [
        { q: "Do you provide weekly office cleaning in Sathorn and Silom?", a: "Yes, weekly office cleaning starts at ฿300/cleaner/hr (3-hour minimum) with tax invoices available." },
        { q: "Can cleaners come on weekends or outside peak office hours?", a: "Yes, subject to building access rules and schedule availability — message us to arrange." },
        { q: "Do you also serve condos in Sathorn?", a: "Yes, weekly condo cleaning starts at ฿280/hr and one-time deep cleaning is also available." },
      ],
    },
  },
  {
    slug: "rama-9-ratchada",
    aliases: ["Rama 9", "พระราม 9", "Ratchada", "รัชดา"],
    featuredServices: ["weekly-cleaning", "condo-cleaning", "office-cleaning", "move-in-move-out"],
    th: {
      name: "พระราม 9 – รัชดา",
      title: "แม่บ้านรายสัปดาห์ ออฟฟิศ คอนโด พระราม 9 รัชดา | Smile Clean",
      description:
        "บริการแม่บ้านรายสัปดาห์ ทำความสะอาดคอนโดและออฟฟิศย่านพระราม 9 รัชดา ห้วยขวาง เริ่มต้น ฿280/ชม. รวมอุปกรณ์ จองผ่าน LINE",
      intro: [
        "โซนพระราม 9 และรัชดาภิเษกเป็นศูนย์กลางคอนโดมิเนียมคนทำงานและอาคารสำนักงาน New CBD ทีมของเรามีบริการทั้งแม่บ้านรายสัปดาห์สำหรับห้องชุดและสำนักงาน",
        "นอกจากรอบรายสัปดาห์ เรายังมีบริการทำความสะอาดก่อนย้ายเข้า-ย้ายออกสำหรับผู้เช่าและเจ้าของห้องที่ต้องการตรวจรับห้องให้เรียบร้อย",
      ],
      buildings: "ครอบคลุมคอนโดและออฟฟิศรอบ MRT พระราม 9, ศูนย์วัฒนธรรม, ห้วยขวาง, อโศก-ดินแดง และแนวถนนรัชดาภิเษก",
      travel: "เดินทางจากฐานอ่อนนุชขึ้นทางพัฒนาการ-พระราม 9 ได้สะดวก ค่าเดินทางคิดตามระยะทางจริงใน Google Maps",
      faqs: [
        { q: "รับแม่บ้านรายสัปดาห์คอนโดย่านพระราม 9 และรัชดาไหม?", a: "รับครับ อัตราคอนโดรายสัปดาห์เริ่มต้น ฿280/คน/ชม. ขั้นต่ำ 3 ชั่วโมง (฿840/ครั้ง) รวมอุปกรณ์และน้ำยา" },
        { q: "มีบริการทำความสะอาดก่อนย้ายออกเพื่อส่งคืนห้องไหม?", a: "มีครับ บริการ Move-In/Move-Out เริ่มต้น ฿1,400 ช่วยเก็บงานละเอียดก่อนส่งมอบ" },
        { q: "ออฟฟิศแถว MRT พระราม 9 จองรายสัปดาห์ได้ไหม?", a: "ได้ครับ อัตราออฟฟิศ ฿300/คน/ชม. พร้อมออกใบเสนอราคาและใบกำกับภาษี" },
      ],
    },
    en: {
      name: "Rama 9 – Ratchada",
      title: "Weekly Maid & Office Cleaning Rama 9 Ratchada | Smile Clean",
      description:
        "Weekly maid service, condo cleaning and office cleaning around Rama 9 and Ratchada from ฿280/hr. Supplies included, easy chat booking.",
      intro: [
        "Rama 9 and Ratchada form Bangkok's New CBD, packed with modern condos and corporate offices. We provide regular weekly cleaning tailored to busy professionals and office teams.",
        "We also handle move-in/move-out and deep cleaning for landlords and tenants preparing for handover.",
      ],
      buildings: "Covers residences and offices near MRT Rama 9, Thailand Cultural Centre, Huai Khwang and Ratchadaphisek.",
      travel: "Easy connection from On Nut via Phatthanakan and Rama 9; transport follows Google Maps driving distance.",
      faqs: [
        { q: "Do you offer weekly condo cleaning in Rama 9 and Ratchada?", a: "Yes, starting at ฿280/cleaner/hr (3-hour minimum = ฿840/visit) with all supplies included." },
        { q: "Can you do move-out cleaning for condos near MRT Rama 9?", a: "Yes, Move-In / Move-Out cleaning starts from ฿1,400." },
        { q: "Do you support weekly office cleaning in Rama 9?", a: "Yes, at ฿300/cleaner/hr with quotations, receipts and tax invoices available." },
      ],
    },
  },
  {
    slug: "lat-phrao",
    aliases: ["Lat Phrao", "ลาดพร้าว"],
    featuredServices: ["weekly-cleaning", "condo-cleaning", "house-cleaning", "office-cleaning"],
    th: {
      name: "ลาดพร้าว",
      title: "แม่บ้านรายสัปดาห์ คอนโด บ้าน ลาดพร้าว | Smile Clean",
      description:
        "บริการแม่บ้านรายสัปดาห์ ทำความสะอาดคอนโด บ้านเดี่ยว และออฟฟิศย่านลาดพร้าว – ห้าแยกลาดพร้าว – โชคชัย 4 เริ่ม ฿280/ชม. จองผ่าน LINE",
      intro: [
        "ย่านลาดพร้าวมีความหลากหลายตั้งแต่คอนโดแนว MRT/BTS ห้าแยกลาดพร้าว ไปจนถึงทาวน์โฮมและบ้านเดี่ยวในซอยโชคชัย 4 – ลาดพร้าว 71 ทีมของเราจัดคิวเข้าบริการได้ทั้งรายสัปดาห์และรายครั้ง",
        "เหมาะสำหรับคนทำงานที่ต้องการแม่บ้านรายสัปดาห์เข้าดูแลประจำทุกสัปดาห์ หรือครอบครัวที่ต้องการบิ๊กคลีนนิ่งก่อนย้ายเข้าอยู่",
      ],
      buildings: "ครอบคลุมคอนโดรอบ BTS ห้าแยกลาดพร้าว, MRT ลาดพร้าว, โชคชัย 4, วังหิน และถนนลาดพร้าว",
      travel: "เดินทางจากฐานอ่อนนุชขึ้นทางเลียบด่วนรามอินทราหรือรัชดาได้สะดวก ค่าเดินทางคิดตามระยะทางจริงใน Google Maps",
      faqs: [
        { q: "รับแม่บ้านรายสัปดาห์คอนโดแถวห้าแยกลาดพร้าวไหม?", a: "รับครับ อัตราคอนโดรายสัปดาห์เริ่มต้น ฿280/คน/ชม. ขั้นต่ำ 3 ชั่วโมง (฿840/ครั้ง) รวมอุปกรณ์และน้ำยา" },
        { q: "บ้านเดี่ยวในซอยลาดพร้าวหรือโชคชัย 4 จองกี่ชั่วโมงดี?", a: "แนะนำ 4–6 ชั่วโมง หรือทีมแม่บ้าน 2 คนในรอบ 3 ชั่วโมง สามารถทัก LINE ส่งรายละเอียดพื้นที่เพื่อประเมินก่อนได้" },
        { q: "ต้องเตรียมอุปกรณ์ให้แม่บ้านไหม?", a: "ไม่ต้องครับ ทีมงานเตรียมอุปกรณ์และน้ำยาทำความสะอาดพื้นฐานครบชุดไปให้" },
      ],
    },
    en: {
      name: "Lat Phrao",
      title: "Weekly Maid, Condo & House Cleaning Lat Phrao | Smile Clean",
      description:
        "Weekly maid service, condo and house cleaning in Lat Phrao and Ha Yaek Lat Phrao from ฿280/hr. Supplies included, book on LINE or Messenger.",
      intro: [
        "Lat Phrao stretches from busy BTS/MRT condos at Ha Yaek Lat Phrao to family townhomes and detached houses along Chok Chai 4 and Lat Phrao 71.",
        "We offer consistent weekly maid schedules as well as one-time deep and move-in cleaning with all equipment included.",
      ],
      buildings: "Covers condos near BTS Ha Yaek Lat Phrao, MRT Lat Phrao, Chok Chai 4 and Lat Phrao Road.",
      travel: "Connected from On Nut via Ratchada or Chalong Rat Expressway; transport follows Google Maps driving distance.",
      faqs: [
        { q: "Do you offer weekly condo cleaning near Ha Yaek Lat Phrao?", a: "Yes, weekly condo rates start at ฿280/cleaner/hr with a 3-hour minimum (฿840/visit)." },
        { q: "Can I book weekly or deep cleaning for a house in Lat Phrao?", a: "Yes, you can pick 3–6 hours or 2 cleaners depending on your home size." },
        { q: "Are cleaning supplies included?", a: "Yes, our team brings standard equipment and cleaning products." },
      ],
    },
  },
  {
    slug: "bang-kapi",
    aliases: ["Bang Kapi", "บางกะปิ"],
    featuredServices: ["weekly-cleaning", "condo-cleaning", "house-cleaning", "deep-cleaning"],
    th: {
      name: "บางกะปิ",
      title: "แม่บ้านรายสัปดาห์ & ทำความสะอาดบางกะปิ | Smile Clean",
      description:
        "บริการแม่บ้านรายสัปดาห์ ทำความสะอาดคอนโด บ้าน และหอพักย่านบางกะปิ – รามคำแหง – ลำสาลี เริ่ม ฿280/ชม. ไม่ต้องโหลดแอป จองผ่าน LINE",
      intro: [
        "โซนบางกะปิและรามคำแหงมีทั้งคอนโดมิเนียมใกล้มหาวิทยาลัย หมู่บ้านจัดสรร และโฮมออฟฟิศจำนวนมาก ทีมแม่บ้านของเราวิ่งจากฐานอ่อนนุชเข้าทางศรีนครินทร์ได้รวดเร็ว",
        "รองรับทั้งแม่บ้านรายสัปดาห์ดูแลต่อเนื่อง ทำความสะอาดก่อนย้ายออก และบริการซักโซฟา/ที่นอนกำจัดไรฝุ่นด้วยเครื่อง Kärcher Puzzi",
      ],
      buildings: "ครอบคลุมแยกบางกะปิ, แฮปปี้แลนด์, รามคำแหง, ลำสาลี, หัวหมาก และถนนนวมินทร์ตอนต้น",
      travel: "เชื่อมตรงจากอ่อนนุชผ่านถนนศรีนครินทร์ถึงบางกะปิได้ไว ค่าเดินทางคิดตามระยะทางจริงใน Google Maps",
      faqs: [
        { q: "จากอ่อนนุชมาบางกะปิค่าเดินทางแพงไหม?", a: "หลายจุดในบางกะปิและหัวหมากอยู่ใกล้ระยะ 8–10 กม. จากอ่อนนุช ค่าเดินทางเริ่มต้น ฿0–70 ตามระยะทาง Google Maps และแจ้งยอดก่อนยืนยันคิว" },
        { q: "มีบริการทำความสะอาดคอนโดก่อนย้ายออกแถวบางกะปิไหม?", a: "มีครับ บริการ Move-In/Move-Out เริ่มต้น ฿1,400 เก็บงานละเอียดพร้อมส่งคืนห้อง" },
        { q: "รับซักโซฟาและที่นอนในย่านบางกะปิด้วยไหม?", a: "รับครับ ซักโซฟาเริ่มต้น ฿1,100 และซักที่นอนเริ่มต้น ฿1,500" },
      ],
    },
    en: {
      name: "Bang Kapi",
      title: "Weekly Maid & Condo Cleaning Bang Kapi | Smile Clean",
      description:
        "Weekly maid service, condo cleaning and deep cleaning in Bang Kapi, Ramkhamhaeng and Hua Mak from ฿280/hr. Book easily via LINE or Messenger.",
      intro: [
        "Bang Kapi and Ramkhamhaeng feature dense residential condos, student residences and family homes along Srinakarin and Lat Phrao.",
        "From our On Nut base, our team reaches Bang Kapi directly via Srinakarin for weekly upkeep, move-out cleans and upholstery steam extraction.",
      ],
      buildings: "Covers Bang Kapi intersection, Ramkhamhaeng, Lam Sali, Hua Mak and Happyland.",
      travel: "Direct route from On Nut along Srinakarin Road; many addresses fall within the 8–10 km distance band.",
      faqs: [
        { q: "How is transport calculated to Bang Kapi?", a: "Based on Google Maps driving distance from On Nut (free within 8 km, ฿70 for 8–10 km), confirmed upfront." },
        { q: "Do you handle move-out cleaning in Bang Kapi condos?", a: "Yes, Move-In / Move-Out cleaning starts from ฿1,400." },
        { q: "Can I book sofa or mattress cleaning in Bang Kapi?", a: "Yes, sofa cleaning starts at ฿1,100 and mattress cleaning starts at ฿1,500." },
      ],
    },
  },
  {
    slug: "suan-luang",
    aliases: ["Suan Luang", "สวนหลวง"],
    featuredServices: ["weekly-cleaning", "house-cleaning", "condo-cleaning", "office-cleaning"],
    th: {
      name: "สวนหลวง",
      title: "แม่บ้านรายสัปดาห์ & ทำความสะอาดสวนหลวง | Smile Clean",
      description:
        "บริการแม่บ้านรายสัปดาห์ ทำความสะอาดบ้านและคอนโดเขตสวนหลวง – พัฒนาการ – ศรีนครินทร์ ใกล้ฐานอ่อนนุช ฟรีค่าเดินทาง 8 กม. เริ่ม ฿280/ชม.",
      intro: [
        "สำนักงานใหญ่ของ Smile Clean ตั้งอยู่ในเขตสวนหลวง (ซอยอ่อนนุช 10) ทำให้ลูกค้าในเขตสวนหลวง พัฒนาการ และศรีนครินทร์ได้ความสะดวกรวดเร็วสูงสุดและแทบทั้งหมดอยู่ในระยะฟรีค่าเดินทาง",
        "เหมาะทั้งสำหรับหมู่บ้านจัดสรรแนวพัฒนาการ-ศรีนครินทร์ คอนโดใกล้ Airport Rail Link หัวหมาก และสำนักงานในย่านสวนหลวง",
      ],
      buildings: "ครอบคลุมเขตสวนหลวง, ถนนพัฒนาการ, อ่อนนุช, ศรีนครินทร์ตอนกลาง และ Airport Link หัวหมาก",
      travel: "อยู่ในเขตเดียวกับฐานตั้งต้นซอยอ่อนนุช 10 จึงแทบทุกจุดฟรีค่าเดินทาง (0–8 กม.)",
      faqs: [
        { q: "อยู่เขตสวนหลวงหรือพัฒนาการฟรีค่าเดินทางไหม?", a: "พื้นที่ส่วนใหญ่ในเขตสวนหลวงอยู่ในระยะ 0–8 กม. จากซอยอ่อนนุช 10 จึงฟรีค่าเดินทางครับ" },
        { q: "รับแม่บ้านรายสัปดาห์สำหรับบ้านในหมู่บ้านแถวพัฒนาการไหม?", a: "รับครับ สามารถจัดรอบแม่บ้านรายสัปดาห์ 3–6 ชั่วโมง หรือทีม 2 คนให้เหมาะกับขนาดบ้านได้" },
        { q: "ออฟฟิศในเขตสวนหลวงขอใบกำกับภาษีได้ไหม?", a: "ได้ครับ เราออกใบเสนอราคา ใบเสร็จ และใบกำกับภาษีถูกต้องสำหรับนิติบุคคล" },
      ],
    },
    en: {
      name: "Suan Luang",
      title: "Weekly Maid & House Cleaning Suan Luang | Smile Clean",
      description:
        "Fast-dispatch weekly maid, house and condo cleaning in Suan Luang, Phatthanakan and Srinakarin. Free transport within 8 km of our Suan Luang base.",
      intro: [
        "Smile Clean is headquartered right in Suan Luang (Soi On Nut 10), giving homes, condos and offices across Phatthanakan and Srinakarin our fastest dispatch and free local transport within 8 km.",
        "Whether you live in a gated housing estate or a condo near ARL Hua Mak, we bring all cleaning supplies and equipment.",
      ],
      buildings: "Covers Suan Luang, Phatthanakan, On Nut, Srinakarin and ARL Hua Mak residences and offices.",
      travel: "Same district as our Soi On Nut 10 base — most addresses enjoy free transportation (0–8 km).",
      faqs: [
        { q: "Is transport free in Suan Luang and Phatthanakan?", a: "Most addresses in Suan Luang fall within 8 km of our Soi On Nut 10 base, where transport is free." },
        { q: "Do you offer weekly cleaning for detached houses in Phatthanakan?", a: "Yes, you can schedule weekly 3–6 hour visits or a 2-cleaner team." },
        { q: "Can offices in Suan Luang receive tax invoices?", a: "Yes, official quotations, receipts and tax invoices are available." },
      ],
    },
  },
  {
    slug: "samut-prakan",
    aliases: ["Samut Prakan", "สมุทรปราการ"],
    featuredServices: ["weekly-cleaning", "house-cleaning", "condo-cleaning", "after-renovation"],
    th: {
      name: "สมุทรปราการ",
      title: "แม่บ้านรายสัปดาห์ & ทำความสะอาดสมุทรปราการ | Smile Clean",
      description:
        "บริการแม่บ้านรายสัปดาห์ ทำความสะอาดบ้าน คอนโด และโรงงาน/ออฟฟิศย่านสมุทรปราการ – สำโรง – ศรีนครินทร์ – บางพลี เริ่ม ฿280/ชม. จองผ่าน LINE",
      intro: [
        "พื้นที่สมุทรปราการฝั่งใกล้กรุงเทพฯ เช่น สำโรง แบริ่ง-เทพารักษ์ ศรีนครินทร์ และบางนา-ตราดตอนต้น มีทั้งคอนโดแนว BTS สายสีเขียว หมู่บ้านขนาดใหญ่ และออฟฟิศจำนวนมาก",
        "ทีมงานของเราให้บริการทั้งแม่บ้านรายสัปดาห์สำหรับบ้านและสำนักงาน รวมถึงบริการ Big Cleaning และหลังรีโนเวทภายในรัศมีให้บริการ 15 กม. จากอ่อนนุช",
      ],
      buildings: "ครอบคลุมสำโรง, ปู่เจ้า, เทพารักษ์, ศรีนครินทร์ตอนปลาย, บางแก้ว และคอนโดแนว BTS สำโรง – ปากน้ำ",
      travel: "เดินทางจากอ่อนนุชออกทางสุขุมวิทหรือศรีนครินทร์สู่สมุทรปราการ ระยะให้บริการมาตรฐานสูงสุด 15 กม. (ตรวจสอบระยะทางก่อนนัดทุกครั้ง)",
      faqs: [
        { q: "รับทำความสะอาดในจังหวัดสมุทรปราการโซนไหนบ้าง?", a: "ครอบคลุมโซนที่อยู่ในระยะ 15 กม. จากอ่อนนุช เช่น สำโรง เทพารักษ์ ศรีนครินทร์ และบางแก้ว ส่งพิกัดทาง LINE เพื่อเช็กพื้นที่ได้เลย" },
        { q: "รับทำความสะอาดหลังรีโนเวทหรือบ้านสร้างใหม่ในสมุทรปราการไหม?", a: "รับครับ บริการ After-Renovation เริ่มต้น ฿2,000 เก็บฝุ่นปูนและคราบสีละเอียด" },
        { q: "จองแม่บ้านรายสัปดาห์สำหรับออฟฟิศแถวสำโรง-บางพลีได้ไหม?", a: "ได้ครับ อัตราออฟฟิศรายสัปดาห์เริ่มต้น ฿300/คน/ชม. พร้อมออกใบกำกับภาษี" },
      ],
    },
    en: {
      name: "Samut Prakan",
      title: "Weekly Maid & House Cleaning Samut Prakan | Smile Clean",
      description:
        "Weekly maid service, house cleaning and post-renovation cleaning in Samut Prakan, Samrong and Srinakarin from ฿280/hr. Book via LINE or Messenger.",
      intro: [
        "Northern Samut Prakan — including Samrong, Thepharak, Srinakarin and Bang Kaeo — is home to BTS-connected condos, large family estates and commercial offices.",
        "We cover addresses within 15 km of our On Nut base for weekly maid visits, deep cleaning and post-renovation handovers.",
      ],
      buildings: "Covers Samrong, BTS Samrong–Pak Nam corridors, Thepharak, Srinakarin and Bang Kaeo.",
      travel: "Direct access south via Sukhumvit or Srinakarin; standard coverage extends up to 15 km from On Nut.",
      faqs: [
        { q: "Which parts of Samut Prakan do you cover?", a: "We cover areas within 15 km of our On Nut base, including Samrong, Thepharak, Srinakarin and Bang Kaeo." },
        { q: "Do you offer post-renovation cleaning in Samut Prakan?", a: "Yes, After-Renovation cleaning starts from ฿2,000." },
        { q: "Can offices in Samrong book weekly cleaning with tax invoices?", a: "Yes, weekly office cleaning starts at ฿300/cleaner/hr with official tax invoices available." },
      ],
    },
  },
];

export function areaForName(name: string): Area | undefined {
  const needle = name.trim().toLowerCase();
  if (!needle) return undefined;
  return AREAS.find((a) => a.aliases.some((alias) => alias.toLowerCase() === needle));
}
