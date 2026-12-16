import type { Metadata } from "next";
import { InstitutionGrid } from "@/components/home/sections";
import { PageIntro, TextLink } from "@/components/ui/misc";
import { content } from "@/lib/repositories";

export const metadata: Metadata = { title: "المؤسسات التعليمية", description: "مؤسسات التعليم العالي في سلطنة عُمان." };

export default async function InstitutionsPage() {
  const items = await content.listInstitutions();
  return (
    <>
      <PageIntro title="المؤسسات التعليمية" lead="مؤسسات التعليم العالي في سلطنة عُمان. اختر مؤسسة لاستعراض مواهبها وإنجازاتها." />
      <div className="shell pb-12">
        <InstitutionGrid items={items} />
        <p className="mt-5 text-caption text-ash">القائمة تعريفية ولا تعني انضمام المؤسسة إلى المبادرة.</p>
        <TextLink href="/contact?topic=institution">طلب انضمام مؤسسة</TextLink>
      </div>
    </>
  );
}
