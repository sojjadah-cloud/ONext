import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Avatar } from "@/components/ui/avatar";
import { Breadcrumbs, SampleNote, TextLink } from "@/components/ui/misc";
import { trackBySlug } from "@/data/taxonomy";
import { content } from "@/lib/repositories";

type Props = { params: Promise<{ track: string; story: string }> };
export async function generateStaticParams() {
  return (await content.listStories()).map((s) => ({ track: s.track, story: s.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const s = await content.getStory(p.track, p.story);
  return s ? { title: s.title, description: s.excerpt, robots: s.isDemo ? { index: false } : undefined } : {};
}

export default async function StoryPage({ params }: Props) {
  const p = await params;
  const story = await content.getStory(p.track, p.story);
  if (!story) notFound();
  const [talent, institution, siblings] = await Promise.all([
    story.talentSlug ? content.getTalent(story.talentSlug) : undefined, content.getInstitution(story.institutionId), content.listStories(story.track),
  ]);
  const next = siblings[(siblings.findIndex((s) => s.slug === story.slug) + 1) % siblings.length];
  const track = trackBySlug(story.track)!;

  return (
    <article className="shell max-w-3xl pb-12 pt-5 md:pt-9">
      <Breadcrumbs items={[{ label: "المسارات", href: "/tracks" }, { label: track.name, href: `/tracks/${track.slug}` }]} />
      <h1 className="text-h1 text-olive">{story.title}</h1>
      <p className="mt-1.5 text-lead text-ash">{story.excerpt}</p>
      {talent ? (
        <Link href={`/talents/${talent.slug}`} className="mt-5 flex items-center gap-3 border-y border-line py-3 hover:bg-sand">
          <Avatar person={talent} className="size-11" />
          <span><span className="block text-h4 text-olive">{talent.name}</span><span className="text-caption text-ash">{talent.major}، {institution?.name}</span></span>
        </Link>
      ) : <p className="mt-4 text-caption text-ash">{institution?.name}</p>}
      <div className="mt-6 space-y-4 text-lead">{story.body.map((b) => <p key={b}>{b}</p>)}</div>
      {story.isDemo && <SampleNote className="mt-6">نص نموذجي للعرض.</SampleNote>}
      {next && next.slug !== story.slug && <TextLink href={`/tracks/${track.slug}/${next.slug}`} className="mt-4">التالي: {next.title}</TextLink>}
    </article>
  );
}
