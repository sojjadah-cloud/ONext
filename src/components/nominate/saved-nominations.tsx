"use client";
import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { nominations, type StoredNomination } from "@/lib/nomination-store";

/** Lets people see, and erase, what this browser holds about them. */
export function SavedNominations() {
  const [items, setItems] = useState<StoredNomination[]>([]);
  useEffect(() => setItems(nominations.list()), []);
  if (!items.length) return null;
  return (
    <section className="mt-6" aria-labelledby="saved-title">
      <h2 id="saved-title" className="text-h3 text-olive">ترشيحات محفوظة على هذا الجهاز</h2>
      <p className="mt-1 text-caption text-ash">تظهر لك وحدك في هذا المتصفح. احذفها إذا كان الجهاز مشتركًا.</p>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        {items.map((n) => (
          <li key={n.reference} className="flex items-center gap-4 py-2.5">
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{n.data.title}</p>
              <p className="flex flex-wrap gap-x-4 text-caption text-ash"><span className="latin">{n.reference}</span><span>{new Intl.DateTimeFormat("ar-OM-u-nu-latn", { dateStyle: "medium" }).format(new Date(n.submittedAt))}</span><span className="text-gold-ink">قيد المراجعة</span></p>
            </div>
            <button type="button" aria-label={`حذف ترشيح ${n.data.title}`} onClick={() => { nominations.remove(n.reference); setItems(nominations.list()); }} className="grid size-11 place-items-center rounded-md text-danger hover:bg-danger-mist"><Trash2 className="size-5" aria-hidden="true" /></button>
          </li>
        ))}
      </ul>
    </section>
  );
}
