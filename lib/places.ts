/** Where an order goes: Egypt's governorates with the region whose sales manager follows each one, and the countries we export to. */
import type { L, Region } from "./data";

/** The four regions are Omar's; which governorate falls in which is our reading of them, to be corrected here if one is wrong. */
export const GOVERNORATES: { id: string; name: L; region: Region["id"] }[] = [
  { id: "cairo", name: ["Cairo", "القاهرة"], region: "cairo" },
  { id: "giza", name: ["Giza", "الجيزة"], region: "cairo" },
  { id: "qalyubia", name: ["Qalyubia", "القليوبية"], region: "cairo" },
  { id: "alexandria", name: ["Alexandria", "الإسكندرية"], region: "alex" },
  { id: "beheira", name: ["Beheira", "البحيرة"], region: "alex" },
  { id: "matrouh", name: ["Matrouh", "مطروح"], region: "alex" },
  { id: "dakahlia", name: ["Dakahlia", "الدقهلية"], region: "delta" },
  { id: "sharqia", name: ["Sharqia", "الشرقية"], region: "delta" },
  { id: "gharbia", name: ["Gharbia", "الغربية"], region: "delta" },
  { id: "menoufia", name: ["Menoufia", "المنوفية"], region: "delta" },
  { id: "kafr-el-sheikh", name: ["Kafr El Sheikh", "كفر الشيخ"], region: "delta" },
  { id: "damietta", name: ["Damietta", "دمياط"], region: "delta" },
  { id: "port-said", name: ["Port Said", "بورسعيد"], region: "cairo" },
  { id: "ismailia", name: ["Ismailia", "الإسماعيلية"], region: "cairo" },
  { id: "suez", name: ["Suez", "السويس"], region: "cairo" },
  { id: "north-sinai", name: ["North Sinai", "شمال سيناء"], region: "cairo" },
  { id: "south-sinai", name: ["South Sinai", "جنوب سيناء"], region: "cairo" },
  { id: "fayoum", name: ["Fayoum", "الفيوم"], region: "upper" },
  { id: "beni-suef", name: ["Beni Suef", "بني سويف"], region: "upper" },
  { id: "minya", name: ["Minya", "المنيا"], region: "upper" },
  { id: "asyut", name: ["Asyut", "أسيوط"], region: "upper" },
  { id: "sohag", name: ["Sohag", "سوهاج"], region: "upper" },
  { id: "qena", name: ["Qena", "قنا"], region: "upper" },
  { id: "luxor", name: ["Luxor", "الأقصر"], region: "upper" },
  { id: "aswan", name: ["Aswan", "أسوان"], region: "upper" },
  { id: "red-sea", name: ["Red Sea", "البحر الأحمر"], region: "upper" },
  { id: "new-valley", name: ["New Valley", "الوادي الجديد"], region: "upper" },
];

/** Countries of the export form, by code; their names come from the browser's own language data at build time. */
export const COUNTRIES = [
  "SA", "AE", "KW", "QA", "BH", "OM", "JO", "IQ", "LB", "PS", "SY", "YE", "LY", "SD", "TN", "DZ", "MA", "MR", "SO", "DJ",
  "SS", "ET", "KE", "UG", "TZ", "RW", "NG", "GH", "CI", "SN", "CM", "TD", "CD", "ZM", "ZW", "MZ", "AO", "ZA",
  "TR", "GB", "DE", "FR", "IT", "ES", "NL", "BE", "GR", "CY", "RO", "PL", "US", "CA", "IN", "PK",
] as const;
