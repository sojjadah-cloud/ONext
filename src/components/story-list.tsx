import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { trackBySlug } from "@/data/taxonomy";
import type { Institution, Story } from "@/lib/types";

export function StoryList({ stories, institutions, showTrack }: { stories: Story[]; institutions: Institution[]; showTrack?: boolean }) {
  return (
    <ul className="divide-y divide-line rounded-lg border border-line bg-white">
      {stories.map((s) => (
        <li key={s.slug} className="relative flex items-center gap-4 p-4 transition-colors first:rounded-t-lg last:rounded-b-lg hover:bg-sand md:px-5">
          <div className="min-w-0 flex-1">
            <h3 className="text-h4 text-olive"><Link href={`/tracks/${s.track}/${s.slug}`} className="after:absolute after:inset-0">{s.title}</Link></h3>
            <p>{s.excerpt}</p>
            <p className="mt-0.5 text-caption text-ash">{showTrack && <span className="text-gold-ink">{trackBySlug(s.track)?.name}، </span>}{institutions.find((i) => i.id === s.institutionId)?.name}</p>
          </div>
          <ChevronLeft className="size-5 shrink-0 text-field" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}
