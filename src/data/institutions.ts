import type { Institution } from "@/lib/types";

/**
 * Real higher-education institutions in Oman (name, governorate, official site).
 * A listing is reference data, not a claim of participation: set `joined` after an institution confirms.
 */
const list: [id: string, name: string, governorate: string, website: string][] = [
  ["squ", "جامعة السلطان قابوس", "مسقط", "https://www.squ.edu.om/"],
  ["utas", "جامعة التقنية والعلوم التطبيقية", "عدة محافظات", "https://www.utas.edu.om/"],
  ["mtc", "الكلية العسكرية التقنية", "مسقط", "https://www.mtc.edu.om/"],
  ["nizwa", "جامعة نزوى", "الداخلية", "https://www.unizwa.edu.om/"],
  ["sohar", "جامعة صحار", "شمال الباطنة", "https://www.su.edu.om/"],
  ["dhofar", "جامعة ظفار", "ظفار", "https://www.du.edu.om/"],
  ["asu", "جامعة الشرقية", "شمال الشرقية", "https://www.asu.edu.om/"],
  ["gutech", "الجامعة الألمانية للتكنولوجيا في عُمان", "مسقط", "https://www.gutech.edu.om/"],
  ["nu", "الجامعة الوطنية للعلوم والتكنولوجيا", "مسقط وشمال الباطنة", "https://nu.edu.om/"],
  ["muscat", "جامعة مسقط", "مسقط", "https://muscatuniversity.edu.om/"],
  ["aou", "الجامعة العربية المفتوحة", "مسقط", "https://www.aou.edu.om/"],
  ["buraimi", "جامعة البريمي", "البريمي", "https://www.uob.edu.om/"],
  ["mec", "كلية الشرق الأوسط", "مسقط", "https://mec.edu.om/"],
  ["mcbs", "الكلية الحديثة للتجارة والعلوم", "مسقط", "https://www.mcbs.edu.om/"],
  ["scd", "الكلية العلمية للتصميم", "مسقط", "https://scd.edu.om/"],
  ["majan", "كلية مجان الجامعية", "مسقط", "https://majancollege.edu.om/"],
  ["suc", "كلية صور الجامعية", "جنوب الشرقية", "https://www.suc.edu.om/"],
  ["buc", "كلية البريمي الجامعية", "البريمي", "https://buc.edu.om/"],
];

/** Official logo files in public/logos. An institution without one shows a neutral icon. */
const logos: Record<string, string> = {
  squ: "/logos/squ.png",
  utas: "/logos/utas.png",
  mtc: "/logos/mtc.png",
  // Official white version, set on a dark tile so it stays readable.
  nizwa: "/logos/nizwa.png",
  muscat: "/logos/muscat.png",
  buraimi: "/logos/buraimi.png",
  sohar: "/logos/sohar.png",
  dhofar: "/logos/dhofar.png",
  asu: "/logos/asu.png",
  nu: "/logos/nu.png",
  aou: "/logos/aou.png",
  mec: "/logos/mec.png",
  mcbs: "/logos/mcbs.png",
  scd: "/logos/scd.png",
  buc: "/logos/buc.png",
};

export const institutions: Institution[] = list.map(([id, name, governorate, website]) => ({ id, name, governorate, website, logo: logos[id], joined: false }));
