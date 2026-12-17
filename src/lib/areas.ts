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

export const UNMAPPED_AREAS: readonly string[] = [
  "Bang Kapi",
  "Lat Phrao",
  "Suan Luang",
  "Samut Prakan",
  "บางกะปิ",
  "ลาดพร้าว",
  "สวนหลวง",
  "สมุทรปราการ",
];

export const AREAS: Area[] = [
  {
    slug: "sukhumvit-asok-phrom-phong",
    aliases: ["Sukhumvit", "สุขุมวิท", "Asok", "อโศก", "Phrom Phong", "พร้อมพงษ์"],
    featuredServices: ["weekly-cleaning", "condo-cleaning", "office-cleaning", "move-in-move-out"],
    th: {
      name: "สุขุมวิท – อโศก – พร้อมพงษ์",
      title: "แม่บ้านรายสัปดาห์ & ทำความสะอาดคอนโด สุขุมวิท อโศก พร้อมพงษ์ | Smile Clean",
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
      title: "Weekly Maid & Condo Cleaning in Sukhumvit, Asok & Phrom Phong | Smile Clean",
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
      title: "แม่บ้านรายสัปดาห์ & ทำความสะอาดคอนโด ทองหล่อ เอกมัย | Smile Clean",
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
      title: "Weekly Maid & Condo Cleaning in Thong Lo & Ekkamai | Smile Clean",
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
      title: "แม่บ้านรายสัปดาห์ & ทำความสะอาดคอนโด อ่อนนุช พระโขนง | Smile Clean",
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
      title: "Weekly Maid & Condo Cleaning in On Nut & Phra Khanong | Smile Clean",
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
      title: "แม่บ้านรายสัปดาห์ คอนโด & ออฟฟิศ พระราม 9 รัชดา | Smile Clean",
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
      title: "Weekly Maid, Condo & Office Cleaning in Rama 9 & Ratchada | Smile Clean",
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
];

export function areaForName(name: string): Area | undefined {
  const needle = name.trim().toLowerCase();
  if (!needle) return undefined;
  return AREAS.find((a) => a.aliases.some((alias) => alias.toLowerCase() === needle));
}
