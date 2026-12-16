import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InstitutionLogo } from "@/components/home/sections";
import { StoryList } from "@/components/story-list";
import { TalentCard } from "@/components/talents/talent-card";
import { EmptyState, SampleNote, SectionHead, TextLink } from "@/components/ui/misc";
import { schedule } from "@/data/schedule";
import { featuredEntry, monthLabel } from "@/lib/month";
import { content } from "@/lib/repositories";

export const metadata: Metadata = { title: "جامعة الشهر", description: "في كل شهر جامعة أو كلية، ومواهب طلبتها." };
export const revalidate = 3600;

export default async function MonthPage() {
  const entry = featuredEntry();
  const [institutions, allTalents, allStories] = await Promise.all([content.listInstitutions(), content.listTalents(), content.listStories()]);
  const institution = institutions.find((i) => i.id === entry.institutionId);
  if (!institution) notFound();
  const talents = allTalents.filter((t) => t.institutionId === institution.id);
  const stories = allStories.filter((s) => s.institutionId === institution.id);

  return (
    <>
      <header className="bg-olive text-white">
        <div className="shell flex items-center gap-4 py-6 md:gap-7 md:py-10">
          <span className="grid h-24 min-w-24 max-w-36 shrink-0 place-items-center rounded-lg bg-white px-2 md:h-32 md:min-w-32 md:max-w-60 md:px-3"><InstitutionLogo institution={institution} className="h-20 md:h-26" /></span>
          <div>
            <p className="text-caption text-gold-bright">جامعة الشهر، {monthLabel(entry.month)}</p>
            <h1 className="text-h1">{institution.name}</h1>
            <p className="text-caption text-white/85">{institution.governorate}</p>
          </div>
        </div>
      </header>

      <section className="shell section" aria-labelledby="month-talents">
        <SectionHead id="month-talents" title="الموهوبون هذا الشهر" />
        <SampleNote className="mb-4">الملفات والقصص المعروضة نماذج للعرض، ولم تصدر عن المؤسسة.</SampleNote>
        {talents.length ? (
          <ul className="grid gap-3 sm:grid-cols-2 nav:grid-cols-3 nav:gap-4">{talents.map((t) => <li key={t.slug}><TalentCard talent={t} institution={institution.name} /></li>)}</ul>
        ) : <EmptyState title="تُنشر المواهب قريبًا">تظهر مواهب هذا الشهر بعد مراجعتها.</EmptyState>}
      </section>

      {stories.length > 0 && (
        <section className="shell pb-8" aria-labelledby="month-stories">
          <SectionHead id="month-stories" title="من محتوى الجامعة" />
          <StoryList stories={stories} institutions={institutions} showTrack />
        </section>
      )}

      <section className="border-t border-line bg-white" aria-labelledby="schedule-title">
        <div className="shell section">
          <SectionHead id="schedule-title" title="جدول الأشهر" />
          <ol className="grid gap-x-10 sm:grid-cols-2">
            {schedule.map((e) => {
              const item = institutions.find((i) => i.id === e.institutionId);
              const now = e.month === entry.month;
              return (
                <li key={e.month} aria-current={now ? "date" : undefined} className="flex min-h-12 items-center gap-4 border-b border-line py-2">
                  <span className={`w-28 shrink-0 text-caption ${now ? "font-semibold text-gold-ink" : "text-ash"}`}>{monthLabel(e.month)}</span>
                  {e.month <= entry.month
                    ? <Link href={`/institutions/${e.institutionId}`} className="font-semibold text-olive hover:underline">{item?.name}</Link>
                    : <span>{item?.name}</span>}
                  {now && <span className="ms-auto rounded-full bg-gold-mist px-3 py-0.5 text-caption text-gold-ink">الآن</span>}
                </li>
              );
            })}
          </ol>
          <TextLink href="/talents" className="mt-3">كل الموهوبين</TextLink>
        </div>
      </section>
    </>
  );
}
