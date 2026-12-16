import Link from "next/link";
import { OrbitMark } from "@/components/brand/art";
import { InstitutionGrid, InstitutionLogo, Objectives, TrackList } from "@/components/home/sections";
import { ButtonLink } from "@/components/ui/button";
import { SectionHead, TextLink } from "@/components/ui/misc";
import { tracks } from "@/data/taxonomy";
import { featuredEntry, monthLabel } from "@/lib/month";
import { content } from "@/lib/repositories";

/** Rebuilt hourly so the institution of the month changes on time. */
export const revalidate = 3600;

const spots = ["left-[68%] -top-[5%]", "left-[68%] top-[76%]", "left-[2%] top-[4%]", "left-[0%] top-[90%]"];

export default async function HomePage() {
  const entry = featuredEntry();
  const [institutions, talents] = await Promise.all([content.listInstitutions(), content.listTalents()]);
  const featured = institutions.find((i) => i.id === entry.institutionId);
  const count = talents.filter((t) => t.institutionId === entry.institutionId).length;

  return (
    <>
      <section className="overflow-clip border-b border-line bg-white">
        <div className="shell grid items-center gap-x-12 gap-y-7 py-8 md:grid-cols-[1.15fr_1fr] md:py-14">
          <div>
            <h1 className="text-wrap text-display text-olive">كل موهبة تستحق أن تُكتشف.{" "}<br />وكل إنجاز يستحق أن يُروى.</h1>
            <p className="mt-3 max-w-xl text-ash">
              منصة ONEXT هي مساحة رقمية تجمع المواهب والابتكارات والإبداعات الطلابية في مؤسسات التعليم العالي بسلطنة عُمان، لتمنح الجيل القادم الفرصة لإبراز قدراته ومشاركة إنجازاته مع المجتمع.
            </p>
            <div className="mt-5 flex gap-3">
              <ButtonLink href="/month" className="max-sm:flex-1 max-sm:px-3">جامعة الشهر</ButtonLink>
              <ButtonLink href="/about" variant="outline" className="max-sm:flex-1 max-sm:px-3">عن المبادرة</ButtonLink>
            </div>
          </div>
          <div className="relative mx-auto w-52 md:w-full md:max-w-104">
            <OrbitMark className="w-full" />
            <ul aria-label="مسارات المنصة" className="max-md:hidden">
              {tracks.map((t, i) => (
                <li key={t.slug} className={`absolute ${spots[i]}`}>
                  <Link href={`/tracks/${t.slug}`} className="flex min-h-9 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-white px-3.5 text-caption font-semibold text-olive transition-colors hover:border-gold hover:bg-gold-mist">
                    <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />{t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {featured && (
        <section className="shell pt-8 md:pt-10" aria-labelledby="month-title">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-lg bg-olive p-4 text-white md:p-5">
            <span className="grid h-18 min-w-18 max-w-36 shrink-0 place-items-center rounded-md bg-white px-2"><InstitutionLogo institution={featured} className="h-14" /></span>
            <div className="min-w-0 flex-1">
              <p className="text-caption text-gold-bright">جامعة الشهر، {monthLabel(entry.month)}</p>
              <h2 id="month-title" className="text-h2">{featured.name}</h2>
              <p className="text-caption text-white/85">عدد المواهب المعروضة: {count}</p>
            </div>
            <ButtonLink href="/month" className="max-sm:w-full">موهوبو هذا الشهر</ButtonLink>
          </div>
        </section>
      )}

      <section className="shell section" aria-labelledby="idea-title">
        <div className="grid gap-x-12 gap-y-6 nav:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 id="idea-title" className="text-h2 text-olive">فكرة المنصة</h2>
            <p className="mt-2">
              ONEXT شبكة إعلامية طلابية تجمع مؤسسات التعليم العالي في سلطنة عُمان. في كل شهر تستضيف المنصة جامعة أو كلية، وتعرّف بمواهب طلبتها وإنجازاتهم ضمن أربعة مسارات.
            </p>
            <TextLink href="/about" className="mt-1">الرؤية والرسالة</TextLink>
          </div>
          <div>
            <h2 className="text-h2 text-olive">الأهداف</h2>
            <div className="mt-1"><Objectives /></div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white" aria-labelledby="tracks-title">
        <div className="shell section">
          <SectionHead id="tracks-title" title="المسارات" link={{ href: "/tracks", label: "كل المحتوى" }} />
          <TrackList />
        </div>
      </section>

      <section className="shell section" aria-labelledby="institutions-title">
        <SectionHead id="institutions-title" title="المؤسسات التعليمية" link={{ href: "/institutions", label: "كل المؤسسات" }} />
        <InstitutionGrid items={institutions.slice(0, 12)} />
      </section>
    </>
  );
}
