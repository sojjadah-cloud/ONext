import type { Metadata } from "next";
import { Directory } from "@/components/talents/directory";
import { PageIntro } from "@/components/ui/misc";
import { content } from "@/lib/repositories";
import { emptyFilters, type TalentFilters } from "@/lib/search";

export const metadata: Metadata = { title: "اكتشف المواهب العُمانية", description: "ابحث بين المواهب الطلابية حسب المؤسسة والتخصص والمجال والمسار." };

export default async function TalentsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [params, talents, institutions] = await Promise.all([searchParams, content.listTalents(), content.listInstitutions()]);
  const initial = Object.fromEntries(
    Object.keys(emptyFilters).map((k) => [k, typeof params[k] === "string" ? params[k].slice(0, 80) : ""]),
  ) as TalentFilters;
  return (
    <>
      <PageIntro title="اكتشف المواهب العُمانية"
        lead="مساحة تجمع المبدعين والمبتكرين والطلبة المتميزين من مختلف مؤسسات التعليم العالي في سلطنة عُمان." />
      <Directory key={JSON.stringify(initial)} talents={talents} institutions={institutions} initial={initial} />
    </>
  );
}
