import { ExternalLink, Trophy } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ShareButton } from "@/components/talents/share-button";
import { TalentCard } from "@/components/talents/talent-card";
import { Avatar } from "@/components/ui/avatar";
import { Breadcrumbs, SampleNote, SectionHead, TextLink } from "@/components/ui/misc";
import { achievementTypeName, fieldName, trackBySlug } from "@/data/taxonomy";
import { content } from "@/lib/repositories";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await content.listTalents()).map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await content.getTalent((await params).slug);
  return t ? { title: t.name, description: t.summary, robots: t.isDemo ? { index: false } : undefined } : {};
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-5 first:border-0 first:pt-0 last:pb-0">
      <h2 className="mb-2 text-h3 text-olive">{title}</h2>
      {children}
    </section>
  );
}

export default async function TalentPage({ params }: Props) {
  const talent = await content.getTalent((await params).slug);
  if (!talent) notFound();
  const [institution, all, stories, institutions] = await Promise.all([
    content.getInstitution(talent.institutionId), content.listTalents(), content.listStories(), content.listInstitutions(),
  ]);
  const track = trackBySlug(talent.track);
  const others = all.filter((t) => t.slug !== talent.slug);
  const related = [...others.filter((t) => t.field === talent.field), ...others.filter((t) => t.field !== talent.field && t.track === talent.track)].slice(0, 3);
  const story = stories.find((s) => s.talentSlug === talent.slug);
  const linkClass = "font-semibold text-olive underline decoration-gold underline-offset-4";
  const facts: [string, ReactNode][] = [
    ["المؤسسة", <Link key="i" href={`/institutions/${talent.institutionId}`} className={linkClass}>{institution?.name}</Link>],
    ["التخصص", talent.major],
    ["المجال", `${fieldName(talent.field)}، ${talent.specialty}`],
    ["المسار", <Link key="t" href={`/tracks/${talent.track}`} className={linkClass}>{track?.name}</Link>],
    ["نوع الإنجاز", achievementTypeName(talent.achievementType)],
  ];

  return (
    <>
      <article className="shell pb-10 pt-4 md:pt-8">
        <Breadcrumbs items={[{ label: "المواهب", href: "/talents" }, { label: talent.name }]} />
        <div className="mt-3 grid items-start gap-4 nav:grid-cols-[19rem_1fr] nav:gap-6">
          <header className="rounded-lg border border-line bg-white p-5 nav:sticky nav:top-22">
            <div className="flex items-center gap-4 nav:flex-col nav:text-center">
              <Avatar person={talent} className="size-20 nav:size-28" />
              <div><h1 className="text-h2 text-olive">{talent.name}</h1><p className="text-caption text-ash">{talent.specialty}</p></div>
            </div>
            <dl className="mt-4 divide-y divide-line border-t border-line">
              {facts.map(([k, v]) => <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-3 py-2.5"><dt className="text-caption text-ash">{k}</dt><dd className="text-caption font-medium">{v}</dd></div>)}
            </dl>
            <div className="mt-3 grid gap-2"><ShareButton title={talent.name} /></div>
          </header>

          <div className="rounded-lg border border-line bg-white p-5 md:p-7">
            <Block title="نبذة"><p>{talent.bio}</p>{story && <TextLink href={`/tracks/${story.track}/${story.slug}`} className="mt-1">{story.title}</TextLink>}</Block>
            <Block title="المهارات">
              <ul className="flex flex-wrap gap-2">{talent.skills.map((s) => <li key={s} className="rounded-full bg-olive-mist px-3 py-1 text-caption text-olive-deep">{s}</li>)}</ul>
            </Block>
            <Block title="الإنجازات">
              <ul className="space-y-3">{talent.achievements.map((a) => <li key={a.title}><h3 className="text-h4">{a.title} <span className="latin text-caption font-medium text-gold-ink">{a.year}</span></h3><p className="text-ash">{a.detail}</p></li>)}</ul>
            </Block>
            <Block title="المشاريع">
              <ul className="space-y-3">{talent.projects.map((p) => <li key={p.title}><h3 className="text-h4">{p.title}</h3><p className="text-ash">{p.detail}</p></li>)}</ul>
            </Block>
            {talent.awards.length > 0 && (
              <Block title="الجوائز"><ul className="space-y-2">{talent.awards.map((a) => <li key={a.title} className="flex gap-2.5"><Trophy className="mt-1 size-4.5 shrink-0 text-gold-ink" aria-hidden="true" /><span>{a.title} <span className="latin text-caption text-gold-ink">{a.year}</span></span></li>)}</ul></Block>
            )}
            {talent.links.length > 0 && (
              <Block title="الروابط">
                <ul>{talent.links.map((l) => (
                  <li key={l.url}><a href={l.url} target="_blank" rel="noopener noreferrer nofollow" className={`inline-flex min-h-11 items-center gap-2 ${linkClass}`}>{l.label}<ExternalLink className="size-4" aria-hidden="true" /><span className="sr-only">يفتح في نافذة جديدة</span></a></li>
                ))}</ul>
              </Block>
            )}
          </div>
        </div>
        {talent.isDemo && <SampleNote className="mt-4">ملف نموذجي للعرض، ولا يصف طالبًا بعينه.</SampleNote>}
      </article>
      {related.length > 0 && (
        <section className="shell pb-12" aria-labelledby="related-title">
          <SectionHead id="related-title" title="مواهب مشابهة" />
          <ul className="grid gap-3 sm:grid-cols-2 nav:grid-cols-3 nav:gap-4">
            {related.map((t) => <li key={t.slug}><TalentCard talent={t} institution={institutions.find((i) => i.id === t.institutionId)?.name ?? ""} /></li>)}
          </ul>
        </section>
      )}
    </>
  );
}
