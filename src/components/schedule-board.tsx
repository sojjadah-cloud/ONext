import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { InstitutionLogo } from "@/components/home/sections";
import { schedule } from "@/data/schedule";
import { monthLabel } from "@/lib/month";
import type { Institution } from "@/lib/types";

/** Months shown before the rest is folded away. */
const NEXT = 6;

function Months({ entries, institutions }: { entries: typeof schedule; institutions: Institution[] }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 nav:grid-cols-3">
      {entries.map((e) => {
        const item = institutions.find((i) => i.id === e.institutionId);
        return item && (
          <li key={e.month} className="relative flex items-center gap-3.5 rounded-lg border border-line bg-white p-3 transition-colors hover:border-olive">
            <span className="grid h-12 w-20 shrink-0 place-items-center"><InstitutionLogo institution={item} className="h-11" /></span>
            <div className="min-w-0">
              <p className="text-caption text-gold-ink">{monthLabel(e.month)}</p>
              <p className="font-semibold text-olive"><Link href={`/institutions/${item.id}`} className="after:absolute after:inset-0 after:rounded-lg">{item.name}</Link></p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function ScheduleBoard({ current, institutions }: { current: string; institutions: Institution[] }) {
  const sorted = [...schedule].sort((a, b) => a.month.localeCompare(b.month));
  const coming = sorted.filter((e) => e.month > current);
  const past = sorted.filter((e) => e.month < current).reverse();
  const later = coming.slice(NEXT);
  const title = "mb-3 text-h4 text-olive";
  return (
    <div className="space-y-7">
      {coming.length > 0 && (
        <div>
          <h3 className={title}>القادمة</h3>
          <Months entries={coming.slice(0, NEXT)} institutions={institutions} />
          {later.length > 0 && (
            <details className="group mt-3">
              <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 font-semibold text-olive hover:underline [&::-webkit-details-marker]:hidden">
                بقية الجدول<ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="pt-2"><Months entries={later} institutions={institutions} /></div>
            </details>
          )}
        </div>
      )}
      {past.length > 0 && <div><h3 className={title}>السابقة</h3><Months entries={past} institutions={institutions} /></div>}
    </div>
  );
}
