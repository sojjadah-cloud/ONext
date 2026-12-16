import type { Metadata } from "next";
import { ResultsBoard } from "@/components/home/sections";
import { PageIntro, SectionHead, TextLink } from "@/components/ui/misc";
import { competitionRules } from "@/data/initiative";

export const metadata: Metadata = { title: "المنافسة السنوية", description: "منافسة سنوية بين اللجان الإعلامية الطلابية في المؤسسات المشاركة ضمن أربعة مسارات." };

const upcoming = [
  ["المؤسسات المشاركة", "بعد تأكيد انضمام المؤسسات."],
  ["المشاركات المتميزة", "مختارات من كل مسار بعد مراجعتها."],
  ["الفائزون", "أصحاب المراكز الأربعة في نهاية الدورة."],
  ["الجوائز", "بعد اعتمادها من الفريق المركزي."],
];

export default function CompetitionPage() {
  return (
    <>
      <PageIntro title="المنافسة السنوية" lead="منافسة بين اللجان الإعلامية الطلابية في المؤسسات المشاركة، بتقديم محتوى إعلامي ضمن المسارات الأربعة." />
      <section className="shell" aria-label="نظام المنافسة">
        <ul className="grid gap-3 sm:grid-cols-2 nav:gap-4">
          {competitionRules.map((r) => <li key={r.title} className="rounded-lg border border-line bg-white p-4 md:p-5"><h2 className="text-h4 text-olive">{r.title}</h2><p className="mt-1 text-ash">{r.detail}</p></li>)}
        </ul>
      </section>
      <section className="shell section" aria-labelledby="results-title">
        <SectionHead id="results-title" title="النتائج" />
        <ResultsBoard />
        <p className="mt-2 text-caption text-ash">تُنشر النتائج بعد اعتماد لجنة التحكيم لنتائج الدورة الأولى.</p>
      </section>
      <section className="border-t border-line bg-white" aria-labelledby="upcoming-title">
        <div className="shell section">
          <SectionHead id="upcoming-title" title="يُنشر لاحقًا" />
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {upcoming.map(([title, text]) => <div key={title} className="border-b border-line py-3"><dt className="text-h4 text-olive">{title}</dt><dd className="text-ash">{text}</dd></div>)}
          </dl>
          <TextLink href="/contact?topic=institution" className="mt-4">طلب مشاركة مؤسسة</TextLink>
        </div>
      </section>
    </>
  );
}
