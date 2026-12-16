import { ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TalentCard } from "@/components/talents/talent-card";
import { InstitutionLogo } from "@/components/home/sections";
import { StoryList } from "@/components/story-list";
import { EmptyState, PageIntro, SampleNote, SectionHead } from "@/components/ui/misc";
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
  return (
    <>
      <PageIntro title={institution.name} crumbs={[{ label: "المؤسسات التعليمية", href: "/institutions" }, { label: institution.name }]} lead={institution.governorate}>
        {institution.logo && <InstitutionLogo institution={institution} className="my-3 h-20" />}
        <a href={institution.website} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-olive hover:underline">الموقع الرسمي<ExternalLink className="size-4" aria-hidden="true" /><span className="sr-only">يفتح في نافذة جديدة</span></a>
      </PageIntro>
      <section className="shell pb-8" aria-labelledby="inst-talents">
        <SectionHead id="inst-talents" title="المواهب" />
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
      {talents.length > 0 && <SampleNote className="shell pb-10">الملفات والقصص المعروضة نماذج للعرض، ولم تصدر عن المؤسسة.</SampleNote>}
    </>
  );
}
