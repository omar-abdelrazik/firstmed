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
export interface ServiceItem { id: string; name: L; desc: L; page?: string }
export interface ServiceGroup { slug: string; title: L; lead: L; items: ServiceItem[] }
export interface Client { name: L; logo?: string; wordmark?: boolean; icon?: IconName }
export interface Category { id: string; name: L; desc: L }
export interface Size { key: string; w: number; h: number; pcs: number; carton: number; set: string }
export interface Variant { key: string; label: L; pcs: number; carton: number; img: string }
export interface Product {
  id: string; cat: string; line?: L; made?: boolean; badge?: L;
  unit: "box" | "pack" | "roll";
  name: L; short: L; desc: L; img: string; bg: string;
  /** the photo is on a white background: it melts into its tinted tile */
  white?: boolean;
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

export const CONTACT: { wa: string; email: string | null; maps: string } = {
  wa: "201500422050",
  /** No email on the site until the group's mailbox on 3mamedical.com exists (Omar, 17 Dec 2026).
   *  Set it here and it shows again in the footer, on the contact page and in the structured data. */
  email: null,
  maps: "https://www.google.com/maps/search/?api=1&query=Tala%2C%20Menoufia%2C%20Egypt",
};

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
    "page": "services/supply",
    "icon": "truck",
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
    "cta": ["Request a supply order", "اطلب توريدة"],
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

/** Who we supply. */
export const SERVICES: ServiceGroup[] = [
  {
    "slug": "services/enterprises",
    "title": ["Hospitals, clinics and pharmacies", "المستشفيات والعيادات والصيدليات"],
    "lead": ["Supply contracts, everyday boxes and a pharmacy price list.", "عقود توريد، وعلب للاستهلاك اليومي، وقائمة أسعار للصيدليات."],
    "items": [
      {
        "id": "hospitals",
        "name": ["Hospitals", "المستشفيات"],
        "desc": ["Supply contracts based on your monthly usage.", "عقود توريد على أساس استهلاكك الشهري."]
      },
      {
        "id": "clinics",
        "name": ["Clinics and medical centres", "العيادات والمراكز الطبية"],
        "desc": ["Boxes of 20 pieces, and 75 for the 6 × 8 cm size.", "علب 20 قطعة، و75 قطعة لمقاس 6 × 8 سم."]
      },
      {
        "id": "pharmacies",
        "name": ["Pharmacies", "الصيدليات"],
        "desc": ["A pharmacy price list from your area sales manager.", "قائمة أسعار للصيدليات من مدير مبيعات منطقتك."]
      }
    ]
  },
  {
    "slug": "services/government",
    "title": ["Tenders and public buyers", "المناقصات والجهات الحكومية"],
    "lead": ["Government and military hospitals, tenders and health programmes.", "المستشفيات الحكومية والعسكرية، والمناقصات، والبرامج الصحية."],
    "items": [
      {
        "id": "tenders",
        "name": ["Tenders", "المناقصات"],
        "desc": ["Items and documents prepared to the tender specification.", "الأصناف والمستندات وفق كراسة الشروط."]
      },
      {
        "id": "public-hospitals",
        "name": ["Government and military hospitals", "المستشفيات الحكومية والعسكرية"],
        "desc": ["Supply under each buyer's own procurement terms.", "التوريد وفق شروط الشراء لدى كل جهة."]
      },
      {
        "id": "programmes",
        "name": ["Health and relief programmes", "البرامج الصحية والإغاثية"],
        "desc": ["Quantities and delivery dates planned with the programme team.", "كميات ومواعيد تسليم نخططها مع فريق البرنامج."]
      }
    ]
  },
  {
    "slug": "services/partners",
    "title": ["Traders and distributors", "التجار والموزعون"],
    "lead": ["A wholesale price list, quantity discounts and private label.", "قائمة أسعار الجملة، وخصومات الكميات، والتصنيع بعلامتك."],
    "items": [
      {
        "id": "distributors",
        "name": ["Traders and distributors", "التجار والموزعون"],
        "desc": ["A wholesale price list, with discounts on quantity and for cash payment.", "قائمة أسعار الجملة، مع خصومات على الكميات وخصم على الدفع النقدي."]
      },
      {
        "id": "importers",
        "name": ["Importers abroad", "المستوردون في الخارج"],
        "page": "services/export",
        "desc": ["Our products for your market, through the export department.", "منتجاتنا لسوقك، عبر قسم التصدير."]
      },
      {
        "id": "oem",
        "name": ["Private label", "التصنيع بعلامتك الخاصة"],
        "page": "services/oem",
        "desc": ["Your brand on products made in our factory.", "علامتك التجارية على منتجات من مصنعنا."]
      }
    ]
  }
];

/** Named clients scroll in the strip; groups of clients are listed in one line under it.
 *  Use a client's logo only with that client's approval, especially government and military bodies. */
export const CLIENTS: Client[] = [
  { "name": ["Maadi Armed Forces Medical Complex", "المجمع الطبي للقوات المسلحة بالمعادي"], "logo": "img/clients/maadi.webp", "icon": "hospital" },
  { "name": ["International Medical Center", "المركز الطبي العالمي"], "logo": "img/clients/imc.webp", "icon": "hospital" },
  { "name": ["Military Production hospitals", "مستشفيات الإنتاج الحربي"], "logo": "img/clients/military-production.webp", "icon": "factory" },
  { "name": ["Aman", "أمان"], "logo": "img/clients/aman.webp", "wordmark": true, "icon": "clinic" },
  { "name": ["Egypt Assistance", "إيجيبت أسيستنس"], "logo": "img/clients/egypt-assistance.webp", "wordmark": true, "icon": "clinic" }
];
export const CLIENT_GROUPS: L = [
  "Private hospitals, clinics, pharmacies and distributors in governorates across Egypt.",
  "إلى جانب مستشفيات خاصة وعيادات وصيدليات وتجار في محافظات مصر المختلفة."
];

export const CATEGORIES: Category[] = [
  {
    "id": "wound",
    "name": ["Wound care", "العناية بالجروح"],
    "desc": ["Right Pro adhesive dressings and absorbent dressings, made in our factory.", "غيار رايت برو الطبي اللاصق والغيار عالي الامتصاص، من مصنعنا."]
  },
  {
    "id": "eye",
    "name": ["Eye care", "العناية بالعين"],
    "desc": ["The Right Pro adhesive eye patch.", "غطاء العين اللاصق من رايت برو."]
  },
  {
    "id": "nonwoven",
    "name": ["Non-woven", "النون ووفن"],
    "desc": ["Non-woven swabs and non-woven fabric, made in our factory.", "سواب نون ووفن وثوب نون ووفن، من مصنعنا."]
  }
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
    "bg": "#E1F1E7",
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
    "img": "img/products/set-pad-10x20.webp",
    "bg": "#DDEAE3",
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
      { "key": "adult", "label": ["Adult", "للكبار"], "pcs": 40, "carton": 45, "img": "img/products/set-eye.webp" },
      { "key": "child", "label": ["Child", "للأطفال"], "pcs": 40, "carton": 45, "img": "img/products/set-eye-child.webp" }
    ],
    "name": ["Eye Patch", "غطاء عين لاصق"],
    "short": ["Adult and child. Box of 40, carton of 45 boxes", "للكبار وللأطفال. علبة 40 قطعة، وكرتونة 45 علبة"],
    "desc": ["Oval adhesive eye patch with a soft absorbent pad in the centre.", "غطاء عين بيضاوي لاصق، بوسادة ماصّة ناعمة في المنتصف."],
    "img": "img/products/set-eye.webp",
    "bg": "#FCECDD",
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
    "badge": ["Pack of 100", "عبوة 100 قطعة"],
    "unit": "pack",
    "pcs": 100,
    "name": ["Non-woven Swab", "سواب نون ووفن"],
    "short": ["10 × 10 cm, 4-ply, pack of 100", "10 × 10 سم، 4 طبقات، عبوة 100 قطعة"],
    "desc": ["Non-woven swabs, 10 × 10 cm, four layers, without X-ray thread.", "سواب من النون ووفن، مقاس 10 × 10 سم، 4 طبقات، بدون مظهر."],
    "img": "img/products/swab.webp",
    "bg": "#E4ECE8",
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
    "white": true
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
    "img": "img/products/fabric-roll.webp",
    "bg": "#E4ECE8",
    "uses": [
      ["Covering examination couches and treatment beds", "فرش أسرّة الكشف وأسرّة العلاج"],
      ["Making single-use sheets and covers", "تصنيع الملايات والأغطية التي تُستخدم مرة واحدة"],
      ["Clinics, physiotherapy and beauty centres", "العيادات ومراكز العلاج الطبيعي والتجميل"]
    ],
    "benefits": [
      ["1 m wide, enough to cover an examination couch", "عرض 1 متر يكفي لفرش سرير الكشف"],
      ["Cut to the length you need", "تقصّ منه الطول اللي تحتاجه"],
      ["Single use, nothing to wash", "يُستخدم مرة واحدة، فلا يحتاج غسيلًا"]
    ],
    "spec": [
      [["Width", "العرض"], ["1 m", "1 متر"]]
    ],
    "white": true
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

/** The first form row of each product, for single "add to request" links. */
export const ORDER_ROW: Record<string, string> = Object.fromEntries(ORDER_GROUPS.map((g) => [g.product.id, g.rows[0].id]));

/** What the factory makes: [products, items]. */
export const MADE_COUNTS: readonly [number, number] = [
  ORDER_GROUPS.filter((g) => g.product.made).length,
  ORDER_GROUPS.filter((g) => g.product.made).reduce((n, g) => n + g.rows.length, 0),
];
