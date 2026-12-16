import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TrackArt, trackTheme } from "@/components/brand/art";
import { StoryList } from "@/components/story-list";
import { TalentCard } from "@/components/talents/talent-card";
import { EmptyState, SampleNote, SectionHead } from "@/components/ui/misc";
import { trackBySlug, tracks } from "@/data/taxonomy";
import { content } from "@/lib/repositories";

type Props = { params: Promise<{ track: string }> };
export const generateStaticParams = () => tracks.map((t) => ({ track: t.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = trackBySlug((await params).track);
  return t ? { title: `مسار ${t.name}`, description: t.summary } : {};
}

export default async function TrackPage({ params }: Props) {
  const track = trackBySlug((await params).track);
  if (!track) notFound();
  const [stories, allTalents, institutions] = await Promise.all([content.listStories(track.slug), content.listTalents(), content.listInstitutions()]);
  const theme = trackTheme[track.slug];
  const talents = allTalents.filter((t) => t.track === track.slug);

  return (
    <>
      <header className={theme.card} style={{ "--track-accent": theme.accent } as React.CSSProperties}>
        <div className="shell flex items-center justify-between gap-6 py-6 md:py-9">
          <div>
            <Link href="/tracks" className="inline-block py-1 text-caption underline underline-offset-4">المسارات</Link>
            <h1 className="text-h1">{track.name}</h1>
            <p className="mt-1 max-w-2xl">{track.summary} {track.description}</p>
            <ul className="mt-3 flex flex-wrap gap-2">{track.examples.map((e) => <li key={e} className="rounded-full border border-current/40 px-3 py-0.5 text-caption">{e}</li>)}</ul>
          </div>
          <TrackArt track={track.slug} className={`w-40 shrink-0 max-md:hidden ${theme.art}`} />
        </div>
      </header>
      <section className="shell pb-8 pt-6" aria-labelledby="stories-title">
        <SectionHead id="stories-title" title="المحتوى" />
        {stories.length ? <StoryList stories={stories} institutions={institutions} /> : <EmptyState title="لا يوجد محتوى بعد">يظهر المحتوى هنا بعد مراجعته ونشره.</EmptyState>}
      </section>
      <section className="shell pb-12" aria-labelledby="track-talents">
        <SectionHead id="track-talents" title="مواهب هذا المسار" link={{ href: `/talents?track=${track.slug}`, label: "عرض الكل" }} />
        <ul className="grid gap-3 sm:grid-cols-2 nav:grid-cols-3 nav:gap-4">
          {talents.slice(0, 3).map((t) => <li key={t.slug}><TalentCard talent={t} institution={institutions.find((i) => i.id === t.institutionId)?.name ?? ""} /></li>)}
        </ul>
        <SampleNote className="mt-5">المحتوى والملفات المعروضة نماذج للعرض.</SampleNote>
      </section>
    </>
  );
}
