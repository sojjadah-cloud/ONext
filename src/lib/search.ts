import type { Talent } from "./types.ts";

/** Folds Arabic spelling variants so «احمد» finds «أحمد» and «هندسه» finds «هندسة». */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[ً-ٰٟـ]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/\s+/g, " ")
    .trim();
}

export const filterKeys = ["institution", "major", "field", "track", "type"] as const;
export type FilterKey = (typeof filterKeys)[number];
export type TalentFilters = { q: string } & Record<FilterKey, string>;

export const emptyFilters: TalentFilters = { q: "", institution: "", major: "", field: "", track: "", type: "" };

export function filterTalents(talents: Talent[], f: TalentFilters, institutionName: (id: string) => string): Talent[] {
  const words = normalize(f.q).split(" ").filter(Boolean);
  return talents.filter((t) => {
    if (f.institution && t.institutionId !== f.institution) return false;
    if (f.major && t.major !== f.major) return false;
    if (f.field && t.field !== f.field) return false;
    if (f.track && t.track !== f.track) return false;
    if (f.type && t.achievementType !== f.type) return false;
    if (!words.length) return true;
    const haystack = normalize([t.name, institutionName(t.institutionId), t.major, t.specialty, t.highlight, ...t.skills].join(" "));
    return words.every((w) => haystack.includes(w));
  });
}
