import clsx from "clsx";
import Link from "next/link";
import { TrackArt, trackTheme } from "@/components/brand/art";
import { trackBySlug } from "@/data/taxonomy";
import type { Institution, Story } from "@/lib/types";

/** Two columns from md up. A last card left alone on its row takes the full width. */
export function StoryList({ stories, institutions, showTrack }: { stories: Story[]; institutions: Institution[]; showTrack?: boolean }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2 md:gap-4">
      {stories.map((s) => {
        const theme = trackTheme[s.track];
        return (
          <li key={s.slug} className="relative flex gap-4 rounded-lg border border-line bg-white p-4 transition-colors hover:border-olive md:p-5 md:last:odd:col-span-2">
            <span className={clsx("grid size-14 shrink-0 place-items-center rounded-md md:size-18", theme.card)} style={{ "--track-accent": theme.accent } as React.CSSProperties}>
              <TrackArt track={s.track} className={clsx("size-9 md:size-12", theme.art)} />
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              {showTrack && <p className="text-caption font-medium text-gold-ink">{trackBySlug(s.track)?.name}</p>}
              <h3 className="text-h4 text-olive"><Link href={`/tracks/${s.track}/${s.slug}`} className="after:absolute after:inset-0 after:rounded-lg">{s.title}</Link></h3>
              <p className="mt-0.5">{s.excerpt}</p>
              <p className="mt-auto pt-2 text-caption text-ash">{institutions.find((i) => i.id === s.institutionId)?.name}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
