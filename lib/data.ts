/**
 * Site data for 3MA Medical Supplies Group. Every visible string is a pair: [English, Arabic].
 *
 * Each language is written for its own reader. Never put the other language's word next to a title on a page.
 *
 * Sources (December 2026): the 3MA pharmacy and wholesale price lists and the export catalogue.
 * - Product names are exactly what is printed on each box.
 * - Pieces per box and boxes per carton come from the carton labels.
 * - Nothing in the range is sterile: write neither "sterile" nor "non-sterile". No shelf-life claims.
 * - No prices on the website: price lists go out through the area sales managers.
 * - Image paths are relative to /public/assets/ (for example "img/products/swab.webp").
 * - Page paths have no leading slash and no language: "services/supply" (Arabic at /, English under /en/).
 */
import type { IconName } from "@/components/Icon";

/** A visible string in both languages: [English, Arabic]. */
export type L = readonly [en: string, ar: string];

export interface City { name: L; lon: number; lat: number }
export interface Region {
  id: "cairo" | "delta" | "alex" | "upper";
  map: L; name: L;
  wa: string; tel: string; local: string; intl: string;
  cities: City[];
}
export interface ExportLine { id: string; country: L; wa: string; tel: string; display: string; call: boolean }
export interface Activity {
  id: "manufacturing" | "supply" | "import" | "export";
  page: string; icon: IconName; photo?: string; alt?: L;
  name: L; short: L; desc: L; points: L[]; cta: L; cta_href?: string;
}
export interface Buyer {
  id: string; as: string; icon: IconName; name: L; title: L; lead: L; about: L; photo: string; alt: L;
  /** they buy from a price list of their own, so the page offers it beside the order */
  prices?: boolean;
  /** they try samples before they buy, so the page asks them for that */
  samples?: boolean;
  steps: Way;
  points: { id?: string; name: L; text: L; more?: { name: L; path: string } }[];
}
/** The ways from a first request to a delivery, in STEPS. */
export type Way = "order" | "trader" | "hospital" | "export";
export interface Client { name: L; logo: string; wordmark?: boolean }
export interface Size { key: string; w: number; h: number; pcs: number; carton: number; set: string }
export interface Variant { key: string; label: L; pcs: number; carton: number; img: string; cut: string }
export interface Product {
  id: string; cat: string; line?: L; made?: boolean; badge?: L;
  unit: "box" | "pack" | "roll";
  name: L; short: L; desc: L; img: string; bg: string;
  /** the colour printed on its box: a dot of it stands beside the name in the packing table */
  dot: string;
  /** the same photo lifted off its background, for the tiles and the home page */
  cut: string;
  /** there is no other photo: the lifted one is shown whole wherever the product appears */
  whole?: boolean;
  sizes?: Size[]; variants?: Variant[]; pcs?: number; carton?: number;
  uses?: L[]; benefits?: L[]; spec?: (readonly [L, L])[];
}

/** The site's own domain. Canonical links, hreflang, the sitemap and link previews (WhatsApp, LinkedIn) use it. */
export const SITE_URL = "https://3mamedical.com";

export const BRAND = {
  "name": ["3MA Medical Supplies Group", "مجموعة 3MA للمستلزمات الطبية"],
  "short": ["3MA", "3MA"],
  "founded": "2021",
  "factory_founded": "2022"
} as const;

/** One area sales manager per region; each number takes calls and WhatsApp. Together they cover every governorate.
 *  Cities place the region on the coverage map (approximate centres, for orientation only). */
export const REGIONS: Region[] = [
  {
    "id": "cairo",
    "map": ["Cairo and Canal", "القاهرة والقناة"],
    "name": ["Cairo and the Canal", "القاهرة والقناة"],
    "wa": "201500422050",
    "tel": "+201500422050",
    "local": "015 0042 2050",
    "intl": "+20 150 042 2050",
    "cities": [
      { "name": ["Cairo", "القاهرة"], "lon": 31.24, "lat": 30.04 },
      { "name": ["Ismailia", "الإسماعيلية"], "lon": 32.27, "lat": 30.6 },
      { "name": ["Suez", "السويس"], "lon": 32.55, "lat": 29.97 },
      { "name": ["Port Said", "بورسعيد"], "lon": 32.3, "lat": 31.26 }
    ]
  },
  {
    "id": "delta",
    "map": ["Delta", "الدلتا"],
    "name": ["Delta (Lower Egypt)", "الدلتا (بحري)"],
    "wa": "201021335335",
    "tel": "+201021335335",
    "local": "010 2133 5335",
    "intl": "+20 102 133 5335",
    "cities": [
      { "name": ["Tanta", "طنطا"], "lon": 31.0, "lat": 30.79 },
      { "name": ["Mansoura", "المنصورة"], "lon": 31.38, "lat": 31.04 },
      { "name": ["Shebin El Kom", "شبين الكوم"], "lon": 31.01, "lat": 30.56 },
      { "name": ["Kafr El Sheikh", "كفر الشيخ"], "lon": 30.94, "lat": 31.11 }
    ]
  },
  {
    "id": "alex",
    "map": ["Alexandria", "الإسكندرية"],
    "name": ["Alexandria and West Delta", "الإسكندرية وغرب الدلتا"],
    "wa": "201001211436",
    "tel": "+201001211436",
    "local": "010 0121 1436",
    "intl": "+20 100 121 1436",
    "cities": [
      { "name": ["Alexandria", "الإسكندرية"], "lon": 29.92, "lat": 31.2 },
      { "name": ["Damanhour", "دمنهور"], "lon": 30.47, "lat": 31.03 }
    ]
  },
  {
    "id": "upper",
    "map": ["Upper Egypt", "الصعيد"],
    "name": ["Upper Egypt", "الصعيد (قبلي)"],
    "wa": "201068808340",
    "tel": "+201068808340",
    "local": "010 6880 8340",
    "intl": "+20 106 880 8340",
    "cities": [
      { "name": ["Beni Suef", "بني سويف"], "lon": 31.1, "lat": 29.07 },
      { "name": ["Minya", "المنيا"], "lon": 30.74, "lat": 28.11 },
      { "name": ["Asyut", "أسيوط"], "lon": 31.18, "lat": 27.18 },
      { "name": ["Sohag", "سوهاج"], "lon": 31.69, "lat": 26.56 },
      { "name": ["Qena", "قنا"], "lon": 32.72, "lat": 26.16 },
      { "name": ["Luxor", "الأقصر"], "lon": 32.64, "lat": 25.69 },
      { "name": ["Aswan", "أسوان"], "lon": 32.9, "lat": 24.09 }
    ]
  }
];

/** Export department: no personal name. The UK number is WhatsApp only. */
export const EXPORT: { lines: ExportLine[] } = {
  "lines": [
    {
      "id": "eg",
      "country": ["Egypt", "مصر"],
      "wa": "201500422050",
      "tel": "+201500422050",
      "display": "+20 150 042 2050",
      "call": true
    },
    {
      "id": "sa",
      "country": ["Saudi Arabia", "السعودية"],
      "wa": "966543162575",
      "tel": "+966543162575",
      "display": "+966 54 316 2575",
      "call": true
    },
    {
      "id": "uk",
      "country": ["United Kingdom", "المملكة المتحدة"],
      "wa": "447395330705",
      "tel": "+447395330705",
      "display": "+44 7395 330705",
      "call": false
    }
  ]
};

export const CONTACT: { wa: string; email: string | null; address: L; register: L } = {
  wa: "201500422050",
  /** No email on the site until the group's mailbox on 3mamedical.com exists (Omar, 17 Dec 2026).
   *  Set it here and it shows again in the footer, on the contact page and in the structured data. */
  email: null,
  /** The city is enough: no street address on the site. */
  address: ["6th of October City, Giza, Egypt", "مدينة 6\u00A0أكتوبر، الجيزة"],
  /** From 3MA's commercial register: the number and the office that keeps it. */
  register: ["Commercial Register no. 42989, 6th of October Investment Office", "سجل تجاري رقم 42989، مكتب استثمار 6\u00A0أكتوبر"],
};

/** The group's own pages, in the order they stand in the footer. The next one (TikTok, say) is a line here and its mark in components/Social.tsx. */
export const SOCIAL: { id: "linkedin" | "instagram" | "facebook"; name: string; url: string }[] = [
  { id: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com/company/147195419/" },
  { id: "instagram", name: "Instagram", url: "https://www.instagram.com/3mamedical/" },
  { id: "facebook", name: "Facebook", url: "https://www.facebook.com/profile.php?id=61597614234264" },
];

/** What the factory holds, each with the mark of the body behind it.
 *  Nothing goes in here until the owners hold it. `h` is how tall the mark stands on a phone, so that a wide one and a round one look the same size. */
export const LICENCES: { id: string; logo: string; h: number; text: [L, L] }[] = [
  { id: "eda", logo: "img/licences/eda.webp", h: 84, text: [["Licensed factory", "مصنع مرخص"], ["Egyptian Drug Authority", "هيئة الدواء المصرية"]] },
  { id: "iso", logo: "img/licences/iso.webp", h: 76, text: [["ISO 13485 certificate", "شهادة ISO 13485"], ["Quality of medical devices", "جودة المستلزمات الطبية"]] },
  { id: "ida", logo: "img/licences/ida.webp", h: 58, text: [["Industrial register", "السجل الصناعي"], ["Industrial Development Authority", "هيئة التنمية الصناعية"]] },
  { id: "goeic", logo: "img/licences/goeic.webp", h: 80, text: [["Exporters’ register", "سجل المصدرين"], ["Export and Import Control", "الرقابة على الصادرات والواردات"]] },
  { id: "fei", logo: "img/licences/fei.webp", h: 78, text: [["Chamber membership", "عضوية الغرفة الصناعية"], ["Federation of Egyptian Industries", "اتحاد الصناعات المصرية"]] },
];

/** What the group does. Each activity has its own page. Say what we do and for whom, plainly. */
export const ACTIVITIES: Activity[] = [
  {
    "id": "manufacturing",
    "page": "manufacturing",
    "icon": "factory",
    "photo": "img/photo/range-sets.webp",
    "alt": ["Right Pro products, each with its box, printed pouch and the piece itself", "منتجات رايت برو، كل صنف بعلبته وعبوته المطبوعة والقطعة نفسها"],
    "name": ["Manufacturing", "التصنيع"],
    "short": ["Right Pro wound care and eye care, and non-woven swabs and fabric, made and packed in our factory.", "منتجات رايت برو للعناية بالجروح والعين، وسواب وثوب النون ووفن، من إنتاج مصنعنا وتعبئته."],
    "desc": ["3MA's factory makes the Right Pro range, each piece in its own pouch printed with its production and expiry dates, and non-woven swabs and fabric.", "يصنع مصنع 3MA منتجات رايت برو، كل قطعة في عبوة مستقلة مطبوع عليها تاريخ الإنتاج وتاريخ الانتهاء، ويصنع كذلك سواب وثوب النون ووفن."],
    "points": [
      ["Adhesive dressing in five sizes", "الغيار الطبي اللاصق بخمسة مقاسات"],
      ["Absorbent dressing in three sizes", "الغيار عالي الامتصاص بثلاثة مقاسات"],
      ["Adhesive eye patch, adult and child", "غطاء العين اللاصق للكبار وللأطفال"],
      ["Non-woven swabs and fabric", "سواب وثوب النون ووفن"]
    ],
    "cta": ["Inside the factory", "تعرّف على المصنع"]
  },
  {
    "id": "supply",
    "page": "supply",
    "icon": "supply",
    "photo": "img/hero/range.webp",
    "alt": ["The Right Pro range in its boxes: adhesive dressings, absorbent dressings and the eye patch", "منتجات رايت برو في علبها: الغيار الطبي اللاصق والغيار عالي الامتصاص وغطاء العين"],
    "name": ["Supply", "التوريدات"],
    "short": ["Hospitals, clinics, pharmacies, distributors and tenders, in every governorate.", "للمستشفيات والعيادات والصيدليات والتجار والمناقصات، في كل المحافظات."],
    "desc": ["We supply hospitals, clinics, pharmacies, distributors and public buyers across Egypt. Each region has its own sales manager, who handles your quotation and delivery.", "نورّد للمستشفيات والعيادات والصيدليات والتجار وجهات الشراء الحكومية في كل محافظات مصر. ولكل منطقة مدير مبيعات يتولى معك عرض السعر والتسليم."],
    "points": [
      ["Supply contracts for hospitals", "عقود توريد للمستشفيات"],
      ["Price lists for pharmacies and for wholesale", "قوائم أسعار للصيدليات وللجملة"],
      ["Tender documents to the specification", "مستندات المناقصات وفق كراسة الشروط"]
    ],
    "cta": ["Request a quote", "اطلب عرض سعر"],
    "cta_href": "services/supply#request"
  },
  {
    "id": "import",
    "page": "services/import",
    "icon": "import",
    "photo": "img/photo/import-routes.webp",
    "alt": ["Routes from several parts of the world converging on Egypt, over a satellite image of the Earth at night", "خطوط من مناطق مختلفة من العالم تتجمع في مصر، على صورة فضائية للأرض ليلًا"],
    "name": ["Import", "الاستيراد"],
    "short": ["Medical supplies outside our production range, imported on request.", "مستلزمات طبية من خارج نطاق إنتاجنا، نستوردها حسب الطلب."],
    "desc": ["We import medical supplies that we do not make, to complete what our customers need. Each item is agreed by specification and quantity, and its documents are checked before we supply it.", "نستورد مستلزمات طبية لا نصنعها، لنكمل احتياجات عملائنا. نتفق على كل صنف بمواصفته وكميته، ونراجع مستنداته قبل توريده."],
    "points": [
      ["Items sourced to your specification", "أصناف حسب المواصفة المطلوبة"],
      ["A written offer: price, lead time and documents", "عرض مكتوب بالسعر والموعد والمستندات"],
      ["Delivered with the rest of your order", "تسليم مع باقي طلبك"]
    ],
    "cta": ["Ask for an item", "اطلب صنفًا للاستيراد"],
    "cta_href": "services/import#request"
  },
  {
    "id": "export",
    "page": "services/export",
    "icon": "globe",
    "photo": "img/photo/range-export.webp",
    "alt": ["Right Pro products, each with its box, printed pouch and the piece itself", "منتجات رايت برو، كل صنف بعلبته وعبوته المطبوعة والقطعة نفسها"],
    "name": ["Export", "التصدير"],
    "short": ["Hospitals, medical centres and distributors abroad, through our export department.", "للمستشفيات والمراكز الطبية والموزعين في الخارج، عبر قسم التصدير."],
    "desc": ["Our export department serves hospitals, medical centres and distributors outside Egypt, with lines in Egypt, Saudi Arabia and the United Kingdom. Every box is labelled in Arabic and English.", "يخدم قسم التصدير المستشفيات والمراكز الطبية والموزعين خارج مصر، بأرقام في مصر والسعودية والمملكة المتحدة. وبيانات كل علبة مكتوبة بالعربية والإنجليزية."],
    "points": [
      ["Made in Egypt", "صنع في مصر"],
      ["Full packing data for every carton", "بيانات التعبئة كاملة لكل كرتونة"],
      ["Licence and certificate copies on request", "نسخ التراخيص والشهادات عند الطلب"]
    ],
    "cta": ["Send an export enquiry", "أرسل استفسار تصدير"],
    "cta_href": "services/export#enquiry"
  }
];

const SEND: [L, L] = [["Send your request", "أرسل الطلب"], ["Your organisation, phone number and governorate.", "باسم جهتك ورقم هاتفك ومحافظتك."]];
const OFFER: [L, L] = [["Receive the quotation", "استلم عرض السعر"], ["Your region’s sales manager calls you with it.", "يتواصل معك مدير مبيعات منطقتك بالأسعار."]];
const RECEIVE: [L, L] = [["Receive your order", "استلم طلبك"], ["Once you approve the quotation, in any governorate.", "بعد موافقتك على العرض، في أي محافظة."]];
/** From the first request to the delivery, as suppliers who sell this way write it: choose, send, receive the offer, receive the goods.
 *  A hospital goes another way: samples first, then the quantities. No step speaks of what it does with the samples. */
export const STEPS: Record<Way, [L, L][]> = {
  order: [[["Choose the items", "اختر الأصناف"], ["By the carton, or a sample to try first.", "بالكرتونة، أو عينة للتجربة أولًا."]], SEND, OFFER, RECEIVE],
  trader: [[["Choose the items and quantities", "اختر الأصناف والكميات"], ["By the carton, or a sample of each first.", "بالكرتونة، أو عينة من كل صنف أولًا."]], SEND, OFFER, RECEIVE],
  hospital: [
    [["Ask for a sample of each size", "اطلب عينة من كل مقاس"], ["And write roughly how much you need, so that we can work out the price.", "واكتب الكميات التي تحتاجها تقريبًا، لنحسب لك السعر."]],
    [["Receive the samples and the quotation", "استلم العينات وعرض السعر"], ["With copies of our licences and certificates.", "ومعهما نسخ التراخيص والشهادات."]],
    [["Agree the quantities with us", "اتفق معنا على الكميات"], ["And on the delivery dates and the contract.", "وعلى مواعيد التسليم والتعاقد."]],
    [["Receive your order", "استلم طلبك"], ["On the dates agreed, in any governorate.", "في المواعيد المتفق عليها، في أي محافظة."]],
  ],
  export: [
    [["Choose the items and quantities", "اختر الأصناف والكميات"], ["And the country they go to.", "والدولة التي ستصل إليها."]],
    [["Receive the quotation", "استلم عرض السعر"], ["In writing: the price, the lead time and the documents for your market.", "مكتوبًا، وفيه السعر وموعد الشحن والمستندات اللازمة لسوقك."]],
    [["Confirm the order", "أكّد الطلب"], ["Once you approve the quotation.", "بعد موافقتك على العرض."]],
    [["We ship the cartons", "نشحن الكراتين"], ["As agreed in the quotation.", "كما ورد في عرض السعر."]],
  ],
};

/** The kinds of buyers we supply. Each has a page with a short address of its own (3mamedical.com/pharmacies), so that an advert can open on it.
 *  `as` is the answer the order form starts with when it is opened from that page. */
export const BUYERS: Buyer[] = [
  {
    "id": "hospitals", "as": "hospital", "icon": "hospital", "samples": true, "steps": "hospital",
    "name": ["Private hospitals", "المستشفيات الخاصة"],
    "title": ["Supplies for private hospitals", "نورّد للمستشفيات الخاصة"],
    "lead": ["A supply contract built on your monthly usage, delivered on an agreed schedule.", "عقد توريد على أساس استهلاكك الشهري، بتسليم حسب جدول متفق عليه."],
    "about": ["Wound dressings, eye patches and non-woven items for private hospitals in every governorate of Egypt: a supply contract built on your monthly usage, delivered on an agreed schedule.", "غيارات الجروح وأغطية العين والنون ووفن للمستشفيات الخاصة في كل محافظات مصر: عقد توريد على أساس استهلاكك الشهري، بتسليم حسب جدول متفق عليه."],
    "photo": "img/cut/right-pro-10x35.webp",
    "alt": ["The 10 × 35 cm adhesive dressing with its box and pouch", "الغيار الطبي اللاصق مقاس 10 × 35 سم مع علبته وعبوته"],
    "points": [
      { "name": ["A supply contract", "عقد توريد"], "text": ["Share your monthly usage, and we quote against it.", "شاركنا استهلاكك الشهري، ونقدّم لك العرض على أساسه."] },
      { "name": ["For theatres and wards", "للعمليات والأقسام"], "text": ["Adhesive dressings in five sizes, absorbent dressings in three, and the eye patch.", "غيار لاصق بخمسة مقاسات، وغيار عالي الامتصاص بثلاثة، وغطاء العين."] },
      { "name": ["Your supplier file", "ملف المورد"], "text": ["Copies of our licences and certificates on request, and you are welcome to visit the factory.", "نسخ التراخيص والشهادات عند الطلب، ونرحب بزيارتك للمصنع."] }
    ]
  },
  {
    "id": "clinics", "as": "clinic", "icon": "clinic", "steps": "order",
    "name": ["Clinics and medical centres", "العيادات والمراكز الطبية"],
    "title": ["Supplies for clinics and medical centres", "نورّد للعيادات والمراكز الطبية"],
    "lead": ["Dressings, swabs and non-woven fabric, delivered in every governorate.", "غيارات وسواب وثوب نون ووفن، بتسليم في كل المحافظات."],
    "about": ["Dressings, swabs and non-woven fabric for clinics and medical centres in every governorate of Egypt, with a sales manager in each region who handles the quotation and the delivery.", "غيارات وسواب وثوب نون ووفن للعيادات والمراكز الطبية في كل محافظات مصر، مع مدير مبيعات لكل منطقة يتولى عرض السعر والتسليم."],
    "photo": "img/cut/right-pro-6x8.webp",
    "alt": ["The 6 × 8 cm adhesive dressing with its box and pouch", "الغيار الطبي اللاصق مقاس 6 × 8 سم مع علبته وعبوته"],
    "points": [
      { "name": ["By the carton", "بالكرتونة"], "text": ["Adhesive dressings come 18 to 38 boxes to a carton, depending on the size.", "الغيار اللاصق من 18 إلى 38 علبة في الكرتونة، حسب المقاس."] },
      { "name": ["For the examination room", "لغرفة الكشف"], "text": ["Dressings for minor wounds, swabs for cleaning, and non-woven fabric for the couch.", "غيار للجروح البسيطة، وسواب للتنظيف، وثوب نون ووفن لفرش السرير."] },
      { "name": ["Someone in your region", "متابعة من منطقتك"], "text": ["Your region’s sales manager handles the quotation and the delivery.", "مدير مبيعات منطقتك يتولى معك عرض السعر والتسليم."] }
    ]
  },
  {
    "id": "pharmacies", "as": "pharmacy", "icon": "pharmacy", "prices": true, "steps": "order",
    "name": ["Pharmacies", "الصيدليات"],
    "title": ["Supplies for pharmacies", "نورّد للصيدليات"],
    "lead": ["A price list for pharmacies, in every governorate.", "قائمة أسعار خاصة بالصيدليات، في كل المحافظات."],
    "about": ["Right Pro dressings and eye patches for pharmacies in every governorate of Egypt, with a price list for pharmacies from your region’s sales manager.", "غيارات رايت برو وأغطية العين للصيدليات في كل محافظات مصر، بقائمة أسعار خاصة بالصيدليات من مدير مبيعات منطقتك."],
    "photo": "img/cut/right-pro-10x12.webp",
    "alt": ["The 10 × 12 cm adhesive dressing with its box and pouch", "الغيار الطبي اللاصق مقاس 10 × 12 سم مع علبته وعبوته"],
    "points": [
      { "name": ["The pharmacy price list", "قائمة أسعار الصيدليات"], "text": ["Ask for it in the order form, and your region’s sales manager sends it.", "اطلبها من نموذج الطلب، ويرسلها لك مدير مبيعات منطقتك."] },
      { "name": ["Clearly labelled boxes", "علب واضحة البيانات"], "text": ["Name, size and pieces on every box, in Arabic and English.", "الاسم والمقاس وعدد القطع على كل علبة، بالعربية والإنجليزية."] },
      { "name": ["Dates on every pouch", "تاريخ على كل عبوة"], "text": ["Each piece is in a pouch of its own, printed with its production and expiry dates.", "كل قطعة في عبوة مستقلة، عليها تاريخ الإنتاج والانتهاء."] }
    ]
  },
  {
    "id": "tenders", "as": "public", "icon": "tender", "samples": true, "steps": "hospital",
    "name": ["Government hospitals and tenders", "المستشفيات الحكومية والمناقصات"],
    "title": ["Supplies for government hospitals and tenders", "نورّد للمستشفيات الحكومية والمناقصات"],
    "lead": ["The items and documents the specification asks for.", "بالأصناف والمستندات التي تطلبها كراسة الشروط."],
    "about": ["Tenders, government and military hospitals, and health programmes: items and documents prepared to each specification, from a company with its own factory in Egypt.", "المناقصات والمستشفيات الحكومية والعسكرية والبرامج الصحية: أصناف ومستندات وفق كراسة الشروط لكل جهة، من شركة لها مصنعها في مصر."],
    "photo": "img/cut/right-pro-10x25.webp",
    "alt": ["The 10 × 25 cm adhesive dressing with its box and pouch", "الغيار الطبي اللاصق مقاس 10 × 25 سم مع علبته وعبوته"],
    "points": [
      { "id": "specification", "name": ["Tenders", "المناقصات"], "text": ["We take part with the items and documents each specification asks for.", "نتقدم للمناقصات بالأصناف والمستندات التي تطلبها كراسة الشروط."] },
      { "name": ["The tender file", "ملف المناقصة"], "text": ["Samples of the items, with copies of our licences and certificates.", "عينات من الأصناف، ومعها نسخ التراخيص والشهادات."] },
      { "id": "public-hospitals", "name": ["Government and military hospitals", "المستشفيات الحكومية والعسكرية"], "text": ["Supply under each buyer’s own procurement terms.", "التوريد وفق شروط الشراء لدى كل جهة."] },
      { "id": "programmes", "name": ["Health and relief programmes", "البرامج الصحية والإغاثية"], "text": ["Quantities and delivery dates planned with the programme team.", "كميات ومواعيد تسليم نخططها مع فريق البرنامج."] }
    ]
  },
  {
    "id": "traders", "as": "trader", "icon": "trader", "prices": true, "steps": "trader",
    "name": ["Traders and distributors", "التجار والموزعون"],
    "title": ["Wholesale for traders and distributors", "نورّد للتجار والموزعين"],
    "lead": ["The wholesale price list, with discounts on quantity and for cash.", "قائمة أسعار الجملة، مع خصومات على الكميات وعلى الدفع النقدي."],
    "about": ["A wholesale price list with discounts on quantity and for cash payment for traders and distributors in Egypt, an export department for importers abroad, and private label.", "قائمة أسعار الجملة مع خصومات على الكميات وعلى الدفع النقدي للتجار والموزعين في مصر، وقسم تصدير للمستوردين في الخارج، والتصنيع بعلامتك الخاصة."],
    "photo": "img/cut/right-pro.webp",
    "alt": ["The 10 × 18 cm adhesive dressing with its box and pouch", "الغيار الطبي اللاصق مقاس 10 × 18 سم مع علبته وعبوته"],
    "points": [
      { "id": "distributors", "name": ["Wholesale prices", "أسعار الجملة"], "text": ["The price per box and the boxes in every carton. Your region’s sales manager sends the list.", "سعر العلبة وعدد العلب في كل كرتونة. يرسل لك القائمة مدير مبيعات منطقتك."] },
      { "id": "importers", "name": ["Outside Egypt", "خارج مصر"], "text": ["Our export department serves distributors abroad.", "يخدم قسم التصدير الموزعين في الخارج."], "more": { "name": ["Export", "التصدير"], "path": "services/export" } },
      { "id": "oem", "name": ["Private label", "التصنيع بعلامتك"], "text": ["Your brand on products from our factory.", "علامتك التجارية على منتجات من مصنعنا."], "more": { "name": ["How it works", "طريقة العمل"], "path": "services/oem" } }
    ]
  }
];

/** Named clients scroll in the strip; groups of clients are listed in one line under it.
 *  Use a client's logo only with that client's approval, especially government and military bodies. */
export const CLIENTS: Client[] = [
  { "name": ["Maadi Armed Forces Medical Complex", "المجمع الطبي للقوات المسلحة بالمعادي"], "logo": "img/clients/maadi.webp" },
  { "name": ["International Medical Center", "المركز الطبي العالمي"], "logo": "img/clients/imc.webp" },
  { "name": ["El Ezaby Pharmacy", "صيدليات العزبي"], "logo": "img/clients/elezaby.webp", "wordmark": true },
  { "name": ["Military Production hospitals", "مستشفيات الإنتاج الحربي"], "logo": "img/clients/military-production.webp" },
  { "name": ["Aman", "أمان"], "logo": "img/clients/aman.webp", "wordmark": true },
  { "name": ["Egypt Assistance", "إيجيبت أسيستنس"], "logo": "img/clients/egypt-assistance.webp", "wordmark": true }
];

export const PRODUCTS: Product[] = [
  {
    "id": "right-pro",
    "cat": "wound",
    "line": ["Right Pro", "رايت برو"],
    "made": true,
    "badge": ["5 sizes", "5 مقاسات"],
    "unit": "box",
    "name": ["Adhesive Dressing", "غيار طبي لاصق"],
    "short": ["Five sizes, from 6 × 8 to 10 × 35 cm", "خمسة مقاسات، من 6 × 8 حتى 10 × 35 سم"],
    "desc": ["Non-woven fabric adhesive dressing with an absorbent pad that does not stick to the wound.", "غيار لاصق من القماش غير المنسوج، بوسادة ماصّة لا تلتصق بالجرح."],
    "img": "img/products/set-rp-10x18.webp",
    "cut": "img/cut/right-pro.webp",
    "bg": "#E1F1E7",
    "dot": "#F37023",
    "sizes": [
      { "key": "6x8", "w": 6, "h": 8, "pcs": 75, "carton": 18, "set": "img/products/set-rp-6x8.webp" },
      { "key": "10x12", "w": 10, "h": 12, "pcs": 20, "carton": 38, "set": "img/products/set-rp-10x12.webp" },
      { "key": "10x18", "w": 10, "h": 18, "pcs": 20, "carton": 28, "set": "img/products/set-rp-10x18.webp" },
      { "key": "10x25", "w": 10, "h": 25, "pcs": 20, "carton": 28, "set": "img/products/set-rp-10x25.webp" },
      { "key": "10x35", "w": 10, "h": 35, "pcs": 20, "carton": 20, "set": "img/products/set-rp-10x35.webp" }
    ],
    "uses": [
      ["Covering wounds after surgery", "تغطية الجروح بعد العمليات الجراحية"],
      ["Cuts and minor wounds in clinics and emergency rooms", "القطوع والجروح البسيطة في العيادات والطوارئ"],
      ["Long incisions, with the 10 × 25 and 10 × 35 cm sizes", "الشقوق الطويلة، بمقاسَي 10 × 25 و10 × 35 سم"]
    ],
    "benefits": [
      ["The absorbent pad does not stick to the wound", "الوسادة الماصّة لا تلتصق بالجرح"],
      ["The adhesive non-woven fabric holds it in place, no bandage needed", "القماش غير المنسوج اللاصق يثبّت الغيار من غير رباط"],
      ["Production and expiry dates on every pack, labels in Arabic and English", "تاريخ الإنتاج والانتهاء على كل عبوة، والبيانات بالعربية والإنجليزية"]
    ],
    "spec": []
  },
  {
    "id": "pads",
    "cat": "wound",
    "line": ["Right Pro", "رايت برو"],
    "made": true,
    "badge": ["3 sizes", "3 مقاسات"],
    "unit": "box",
    "name": ["Absorbent Dressing", "غيار عالي الامتصاص غير لاصق"],
    "short": ["Three sizes, from 10 × 10 to 15 × 25 cm", "ثلاثة مقاسات، من 10 × 10 حتى 15 × 25 سم"],
    "desc": ["Soft absorbent dressing without adhesive, held in place with a bandage or tape.", "غيار ماصّ ناعم غير لاصق للعناية بالجروح، يُثبَّت بالرباط أو البلاستر."],
    "img": "img/products/set-pad-10x10.webp",
    "cut": "img/cut/pads.webp",
    "bg": "#DDEAE3",
    "dot": "#24277E",
    "sizes": [
      { "key": "10x10", "w": 10, "h": 10, "pcs": 25, "carton": 40, "set": "img/products/set-pad-10x10.webp" },
      { "key": "10x20", "w": 10, "h": 20, "pcs": 15, "carton": 40, "set": "img/products/set-pad-10x20.webp" },
      { "key": "15x25", "w": 15, "h": 25, "pcs": 10, "carton": 38, "set": "img/products/set-pad-15x25.webp" }
    ],
    "uses": [
      ["Open wounds and cuts, after cleaning", "الجروح المفتوحة والقطوع بعد تنظيفها"],
      ["Wounds with discharge that need an absorbent layer", "الجروح التي فيها إفرازات وتحتاج طبقة ماصّة"],
      ["Dressing changes in wards, emergency rooms and clinics", "تغيير الغيار في الأقسام والطوارئ والعيادات"]
    ],
    "benefits": [
      ["Soft absorbent filling", "حشوة ماصّة ناعمة"],
      ["Sealed edges on all four sides", "حوافّ مقفولة من الأربع جهات"],
      ["No adhesive, so you fix it with a bandage or tape, as the wound needs", "من غير لاصق، فتثبّته بالرباط أو البلاستر حسب مكان الجرح"]
    ],
    "spec": []
  },
  {
    "id": "eye-pad",
    "cat": "eye",
    "line": ["Right Pro", "رايت برو"],
    "made": true,
    "badge": ["Adult and child", "للكبار وللأطفال"],
    "unit": "box",
    "pcs": 40,
    "carton": 45,
    "variants": [
      { "key": "adult", "label": ["Adult", "للكبار"], "pcs": 40, "carton": 45, "img": "img/products/set-eye.webp", "cut": "img/cut/eye-pad.webp" },
      { "key": "child", "label": ["Child", "للأطفال"], "pcs": 40, "carton": 45, "img": "img/products/set-eye-child.webp", "cut": "img/cut/eye-child.webp" }
    ],
    "name": ["Eye Patch", "غطاء عين لاصق"],
    "short": ["Adult and child. Box of 40, carton of 45 boxes", "للكبار وللأطفال. علبة 40 قطعة، وكرتونة 45 علبة"],
    "desc": ["Oval adhesive eye patch with a soft absorbent pad in the centre.", "غطاء عين بيضاوي لاصق، بوسادة ماصّة ناعمة في المنتصف."],
    "img": "img/products/set-eye.webp",
    "cut": "img/cut/eye-pad.webp",
    "bg": "#FCECDD",
    "dot": "#7D2F4B",
    "uses": [
      ["Covering the eye after eye surgery", "تغطية العين بعد عمليات العيون"],
      ["Protecting an injured eye", "حماية العين المصابة"],
      ["Covering the eye during treatment, as the doctor advises", "تغطية العين أثناء العلاج حسب توجيه الطبيب"]
    ],
    "benefits": [
      ["Oval, to cover the area around the eye", "شكل بيضاوي يغطي محيط العين"],
      ["Soft absorbent pad in the centre", "وسادة ماصّة ناعمة في المنتصف"],
      ["Adhesive edge holds it without tape", "حافة لاصقة تثبّته من غير بلاستر"]
    ],
    "spec": [
      [["Sizes", "المقاسات"], ["Adult and child", "للكبار وللأطفال"]],
      [["Pieces per box", "عدد القطع في العلبة"], ["40", "40 قطعة"]],
      [["Boxes per carton", "عدد العلب في الكرتونة"], ["45 boxes, 1,800 pieces", "45 علبة، بإجمالي 1,800 قطعة"]]
    ]
  },
  {
    "id": "swab",
    "cat": "nonwoven",
    "made": true,
    "badge": ["10 × 10 cm, 4-ply", "10 × 10 سم، 4 طبقات"],
    "unit": "pack",
    "pcs": 100,
    "name": ["Non-woven Swab", "سواب نون ووفن"],
    "short": ["10 × 10 cm, 4-ply, pack of 100", "10 × 10 سم، 4 طبقات، عبوة 100 قطعة"],
    "desc": ["Non-woven swabs, 10 × 10 cm, four layers, without X-ray thread.", "سواب من النون ووفن، مقاس 10 × 10 سم، 4 طبقات، بدون مظهر."],
    "img": "img/cut/swab.webp",
    "cut": "img/cut/swab.webp",
    "bg": "#EAF3EE",
    "dot": "#009A4E",
    "uses": [
      ["Cleaning and covering wounds during dressing changes", "تنظيف الجروح وتغطيتها أثناء تغيير الغيار"],
      ["Clinics, emergency rooms and wards", "العيادات والطوارئ والأقسام"],
      ["First-aid kits", "شنط الإسعافات الأولية"]
    ],
    "benefits": [["Four layers in every swab", "4 طبقات في كل سواب"], ["A pack of 100 for daily use", "عبوة 100 قطعة للاستخدام اليومي"]],
    "spec": [
      [["Size", "المقاس"], ["10 × 10 cm", "10 × 10 سم"]],
      [["Layers", "الطبقات"], ["4", "4 طبقات"]],
      [["X-ray thread", "المظهر"], ["Without", "بدون مظهر"]],
      [["Pack", "العبوة"], ["100 pieces", "100 قطعة"]]
    ],
    "whole": true
  },
  {
    "id": "fabric-roll",
    "cat": "nonwoven",
    "made": true,
    "badge": ["1 m wide", "عرض 1 متر"],
    "unit": "roll",
    "name": ["Non-woven Fabric Bolt", "ثوب نون ووفن"],
    "short": ["1 m wide", "بعرض 1 متر"],
    "desc": ["White non-woven fabric, 1 m wide.", "قماش نون ووفن أبيض، بعرض 1 متر."],
    "img": "img/cut/fabric-roll.webp",
    "cut": "img/cut/fabric-roll.webp",
    "bg": "#EAF3EE",
    "dot": "#7DC39C",
    "uses": [
      ["Covering examination couches and treatment beds", "فرش أسرّة الكشف وأسرّة العلاج"],
      ["Making single-use sheets and covers", "تصنيع الملايات والأغطية التي تُستخدم مرة واحدة"],
      ["Clinics, physiotherapy and beauty centres", "العيادات ومراكز العلاج الطبيعي والتجميل"]
    ],
    "benefits": [
      ["1 m wide, enough to cover an examination couch", "عرض 1 متر يكفي لفرش سرير الكشف"],
      ["Cut to the length you need", "تقصّ منه الطول الذي تحتاجه"],
      ["Single use, nothing to wash", "يُستخدم مرة واحدة، فلا يحتاج غسيلًا"]
    ],
    "spec": [
      [["Width", "العرض"], ["1 m", "1 متر"]]
    ],
    "whole": true
  }
];

/* ---------------------------------------------------------------- derived */

export interface OrderRow { id: string; label: L; pcs: number | null; carton: number | null; img: string }
export interface OrderGroup { product: Product; unit: Product["unit"]; rows: OrderRow[] }

/** Rows for the supply and export request forms: one row per item as listed in the price lists. */
export const ORDER_GROUPS: OrderGroup[] = PRODUCTS.map((p) => {
  let rows: OrderRow[];
  if (p.sizes) {
    rows = p.sizes.map((z) => ({ id: `${p.id}:${z.key}`, label: [`${z.w} × ${z.h} cm`, `${z.w} × ${z.h} سم`] as const, pcs: z.pcs, carton: z.carton, img: z.set }));
  } else if (p.variants) {
    rows = p.variants.map((v) => ({ id: `${p.id}:${v.key}`, label: v.label, pcs: v.pcs, carton: v.carton, img: v.img }));
  } else if (p.id === "swab") {
    rows = [{ id: "swab:10x10", label: ["10 × 10 cm, 4-ply", "10 × 10 سم، 4 طبقات"], pcs: p.pcs ?? null, carton: null, img: p.img }];
  } else {
    rows = [{ id: "fabric-roll:1m", label: ["1 m wide", "عرض 1 متر"], pcs: null, carton: null, img: p.img }];
  }
  return { product: p, unit: p.unit, rows };
});
