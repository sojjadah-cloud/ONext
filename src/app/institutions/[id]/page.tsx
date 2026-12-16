import { CalendarDays, ExternalLink, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TalentCard } from "@/components/talents/talent-card";
import { InstitutionLogo } from "@/components/home/sections";
import { StoryList } from "@/components/story-list";
import { Breadcrumbs, EmptyState, SampleNote, SectionHead } from "@/components/ui/misc";
import { schedule } from "@/data/schedule";
import { monthLabel } from "@/lib/month";
import { content } from "@/lib/repositories";

type Props = { params: Promise<{ id: string }> };
export async function generateStaticParams() {
  return (await content.listInstitutions()).map(({ id }) => ({ id }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = await content.getInstitution((await params).id);
  return i ? { title: i.name, robots: i.joined ? undefined : { index: false } } : {};
}

export default async function InstitutionPage({ params }: Props) {
  const institution = await content.getInstitution((await params).id);
  if (!institution) notFound();
  const [allTalents, allStories] = await Promise.all([content.listTalents(), content.listStories()]);
  const talents = allTalents.filter((t) => t.institutionId === institution.id);
  const stories = allStories.filter((s) => s.institutionId === institution.id);
  const month = schedule.find((e) => e.institutionId === institution.id)?.month;
  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="shell pb-6 pt-3 md:pb-8 md:pt-5">
          <Breadcrumbs items={[{ label: "المؤسسات التعليمية", href: "/institutions" }, { label: institution.name }]} />
          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-3">
            <span className="grid h-24 w-28 shrink-0 place-items-center rounded-lg border border-line bg-white p-2.5 md:h-32 md:w-48 md:p-4"><InstitutionLogo institution={institution} className={institution.logo ? "h-auto max-h-18 md:max-h-24" : "h-16 md:h-20"} /></span>
            <div className="min-w-0 flex-1">
              <h1 className="text-h1 text-olive">{institution.name}</h1>
              <ul className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 text-caption text-ash">
                <li className="flex items-center gap-1.5"><MapPin className="size-4 text-gold-ink" aria-hidden="true" />{institution.governorate}</li>
                {month && <li className="flex items-center gap-1.5"><CalendarDays className="size-4 text-gold-ink" aria-hidden="true" />مؤسسة شهر {monthLabel(month)}</li>}
              </ul>
            </div>
            <a href={institution.website} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-olive px-4 font-semibold text-olive transition hover:bg-olive hover:text-white max-sm:w-full">الموقع الرسمي<ExternalLink className="size-4" aria-hidden="true" /><span className="sr-only">يفتح في نافذة جديدة</span></a>
          </div>
        </div>
      </header>
      <section className="shell section" aria-labelledby="inst-talents">
        <SectionHead id="inst-talents" title="المواهب" />
        {(talents.length > 0 || stories.length > 0) && <SampleNote className="mb-4">الملفات والقصص المعروضة نماذج للعرض، ولم تصدر عن المؤسسة.</SampleNote>}
        {talents.length ? (
          <ul className="grid gap-3 sm:grid-cols-2 nav:grid-cols-3 nav:gap-4">{talents.map((t) => <li key={t.slug}><TalentCard talent={t} institution={institution.name} /></li>)}</ul>
        ) : <EmptyState title="لا توجد مواهب منشورة بعد">تظهر المواهب هنا في شهر استضافة {institution.name}.</EmptyState>}
      </section>
      {stories.length > 0 && (
        <section className="shell pb-12" aria-labelledby="inst-stories">
          <SectionHead id="inst-stories" title="المحتوى" />
          <StoryList stories={stories} institutions={[institution]} showTrack />
        </section>
      )}
    </>
  );
}
