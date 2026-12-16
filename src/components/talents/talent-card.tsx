import { Award, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { fieldName } from "@/data/taxonomy";
import type { Talent } from "@/lib/types";

/** Phones get one tappable row; wider screens add the achievement and an explicit profile link. */
export function TalentCard({ talent, institution }: { talent: Talent; institution: string }) {
  return (
    <article className="relative flex h-full flex-col rounded-lg border border-line bg-white p-4 transition-colors hover:border-olive sm:p-5">
      <div className="flex items-center gap-3.5">
        <Avatar person={talent} className="size-14 sm:size-16" />
        <div className="min-w-0 flex-1">
          <h3 className="text-h4 text-olive"><Link href={`/talents/${talent.slug}`} className="after:absolute after:inset-0 after:rounded-lg">{talent.name}</Link></h3>
          <p className="text-caption text-ash">{institution}</p>
          <p className="text-caption text-gold-ink">{talent.major}، {fieldName(talent.field)}</p>
        </div>
        <ChevronLeft className="size-5 shrink-0 text-field sm:hidden" aria-hidden="true" />
      </div>
      <p className="mt-3 text-caption sm:text-body">{talent.summary}</p>
      <p className="mb-3 mt-3 flex items-start gap-2 text-caption text-ash max-sm:hidden">
        <Award className="mt-0.5 size-4 shrink-0 text-gold-ink" aria-hidden="true" /><span><span className="sr-only">أبرز إنجاز: </span>{talent.highlight}</span>
      </p>
      <span className="mt-auto flex items-center gap-1 border-t border-line pt-3 text-caption font-semibold text-olive max-sm:hidden" aria-hidden="true">عرض الملف الشخصي<ChevronLeft className="size-4" /></span>
    </article>
  );
}
