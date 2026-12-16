"use client";
import { Search, SlidersHorizontal, X } from "lucide-react";
import clsx from "clsx";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState, SampleNote } from "@/components/ui/misc";
import { achievementTypes, fields, tracks } from "@/data/taxonomy";
import { emptyFilters, filterKeys, filterTalents, type FilterKey, type TalentFilters } from "@/lib/search";
import type { Institution, Talent } from "@/lib/types";
import { TalentCard } from "./talent-card";

const labels: Record<FilterKey, { label: string; all: string }> = {
  institution: { label: "المؤسسة التعليمية", all: "كل المؤسسات" },
  major: { label: "التخصص", all: "كل التخصصات" },
  field: { label: "مجال الموهبة", all: "كل المجالات" },
  track: { label: "المسار", all: "كل المسارات" },
  type: { label: "نوع الإنجاز", all: "كل الأنواع" },
};

const resultLabel = (n: number) => (n === 0 ? "لا توجد نتائج" : n === 1 ? "موهبة واحدة" : n === 2 ? "موهبتان" : n <= 10 ? `${n} مواهب` : `${n} موهبة`);

export function Directory({ talents, institutions, initial }: { talents: Talent[]; institutions: Institution[]; initial: TalentFilters }) {
  const [filters, setFilters] = useState(initial);
  const [open, setOpen] = useState(false);
  const deferred = useDeferredValue(filters);

  const nameOf = useMemo(() => {
    const map = new Map(institutions.map((i) => [i.id, i.name]));
    return (id: string) => map.get(id) ?? "";
  }, [institutions]);
  const options: Record<FilterKey, { value: string; label: string }[]> = useMemo(() => ({
    institution: institutions.map((i) => ({ value: i.id, label: i.name })),
    major: [...new Set(talents.map((t) => t.major))].sort((a, b) => a.localeCompare(b, "ar")).map((m) => ({ value: m, label: m })),
    field: fields.map((f) => ({ value: f.slug, label: f.name })),
    track: tracks.map((t) => ({ value: t.slug, label: t.name })),
    type: achievementTypes.map((a) => ({ value: a.slug, label: a.name })),
  }), [institutions, talents]);

  // Keep the address in step so a filtered view can be shared or reopened.
  useEffect(() => {
    const params = new URLSearchParams(Object.entries(deferred).filter(([, v]) => v));
    const next = params.size ? `?${params}` : "";
    if (next !== window.location.search) window.history.replaceState(null, "", window.location.pathname + next);
  }, [deferred]);

  const results = useMemo(() => filterTalents(talents, deferred, nameOf), [talents, deferred, nameOf]);
  const active = filterKeys.filter((k) => filters[k]);
  const set = (key: keyof TalentFilters, value: string) => setFilters((f) => ({ ...f, [key]: value }));
  const labelOf = (k: FilterKey) => options[k].find((o) => o.value === filters[k])?.label ?? filters[k];

  return (
    <div className="shell pb-12">
      <search className="block rounded-lg border border-line bg-white p-3 md:p-5">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <label htmlFor="talent-search" className="sr-only">ابحث باسم الطالب أو المؤسسة أو المهارة</label>
            <Search className="pointer-events-none absolute start-3.5 top-1/2 size-5 -translate-y-1/2 text-olive" aria-hidden="true" />
            <input id="talent-search" type="search" value={filters.q} onChange={(e) => set("q", e.target.value)} placeholder="اسم أو مؤسسة أو مهارة" autoComplete="off" enterKeyHint="search" maxLength={80} className="control ps-11" />
          </div>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="talent-filters" className="flex min-h-11 items-center gap-1.5 rounded-md border border-olive px-3.5 font-semibold text-olive nav:hidden">
            <SlidersHorizontal className="size-5" aria-hidden="true" />تصفية{active.length > 0 && <span className="latin">({active.length})</span>}
          </button>
        </div>
        <div id="talent-filters" className={clsx("mt-3 grid-cols-2 gap-2.5 nav:grid nav:grid-cols-5", open ? "grid" : "hidden")}>
          {filterKeys.map((k) => (
            <div key={k}>
              <label htmlFor={`filter-${k}`} className="mb-1 block text-caption text-ash">{labels[k].label}</label>
              <select id={`filter-${k}`} value={filters[k]} onChange={(e) => set(k, e.target.value)} className="control">
                <option value="">{labels[k].all}</option>
                {options[k].map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          ))}
        </div>
      </search>

      <div className="mt-3 flex min-h-11 flex-wrap items-center gap-2">
        <h2 className="me-3 text-h4 text-olive" role="status">{resultLabel(results.length)}</h2>
        {active.map((k) => (
          <button key={k} type="button" onClick={() => set(k, "")} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-olive-mist px-3 text-caption text-olive-deep hover:bg-gold-mist">
            {labelOf(k)}<X className="size-4" aria-hidden="true" /><span className="sr-only">إزالة تصفية {labels[k].label}</span>
          </button>
        ))}
        {(active.length > 0 || filters.q) && <button type="button" onClick={() => setFilters(emptyFilters)} className="min-h-10 px-3 text-caption font-semibold text-olive underline underline-offset-4">مسح الكل</button>}
      </div>

      {results.length ? (
        <ul className="mt-2 grid gap-3 sm:grid-cols-2 nav:grid-cols-3 nav:gap-4">
          {results.map((t) => <li key={t.slug}><TalentCard talent={t} institution={nameOf(t.institutionId)} /></li>)}
        </ul>
      ) : (
        <div className="mt-3">
          <EmptyState title="لم نجد موهبة بهذه المواصفات" action={<Button onClick={() => setFilters(emptyFilters)}>عرض كل المواهب</Button>}>
            جرّب كلمة أقصر، أو أزل بعض خيارات التصفية.
          </EmptyState>
        </div>
      )}
      <SampleNote className="mt-5">الملفات المعروضة نماذج للعرض، وتُستبدل بملفات الطلبة بعد اعتمادها.</SampleNote>
    </div>
  );
}
