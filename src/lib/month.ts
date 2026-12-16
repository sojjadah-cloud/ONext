import { schedule } from "../data/schedule.ts";

export const currentMonth = (now = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Muscat", year: "numeric", month: "2-digit" }).format(now).slice(0, 7);

/** The entry for this month, or the latest earlier one when a month has not been scheduled. */
export function featuredEntry(now = new Date()) {
  const month = currentMonth(now);
  return [...schedule].sort((a, b) => b.month.localeCompare(a.month)).find((e) => e.month <= month) ?? schedule[0];
}

export const monthLabel = (month: string) =>
  new Intl.DateTimeFormat("ar-OM-u-nu-latn", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${month}-01T00:00:00Z`));
