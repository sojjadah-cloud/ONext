import Link from "next/link";
import { OrbitMark } from "@/components/brand/art";
import { InstitutionGrid, InstitutionLogo, TrackList } from "@/components/home/sections";
import { Avatar } from "@/components/ui/avatar";
import { ButtonLink } from "@/components/ui/button";
import { SampleNote, SectionHead, TextLink } from "@/components/ui/misc";
import { fieldName, tracks } from "@/data/taxonomy";
import { featuredEntry, monthLabel } from "@/lib/month";
import { content } from "@/lib/repositories";

/** Rebuilt hourly so the institution of the month changes on time. */
export const revalidate = 3600;

const spots = ["left-[68%] -top-[5%]", "left-[68%] top-[76%]", "left-[2%] top-[4%]", "left-[0%] top-[90%]"];

/** One short paragraph per topic. The full text lives on the linked page. */
const briefs = [
  { title: "الفكرة", text: "شبكة إعلامية طلابية تستضيف في كل شهر جامعة أو كلية وتعرّف بمواهب طلبتها.", href: "/about", more: "الرؤية والرسالة" },
  { title: "الأهداف", text: "اكتشاف المواهب، وإبراز الإنجازات، وتعزيز مهارات صناعة المحتوى.", href: "/about#objectives-title", more: "كل الأهداف" },
  { title: "آلية العمل", text: "لجنة طلابية في كل مؤسسة ترصد المواهب وتنتج المحتوى، ثم يُراجع ويُنشر.", href: "/about#process-title", more: "الخطوات" },
  { title: "المنافسة السنوية", text: "تتنافس اللجان في المسارات الأربعة، ويُكرّم المتميزون في نهاية العام.", href: "/competition", more: "نظام المنافسة" },
];

export default async function HomePage() {
  const entry = featuredEntry();
  const [institutions, talents] = await Promise.all([content.listInstitutions(), content.listTalents()]);
  const featured = institutions.find((i) => i.id === entry.institutionId);
  const count = talents.filter((t) => t.institutionId === entry.institutionId).length;
  /** One talent from each of four other institutions. */
  const faces = talents
    .filter((t, i) => t.institutionId !== entry.institutionId && talents.findIndex((x) => x.institutionId === t.institutionId) === i)
    .slice(0, 4);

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
              <ButtonLink href="/month" className="max-sm:flex-1 max-sm:px-3">مؤسسة الشهر</ButtonLink>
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
              <p className="text-caption text-gold-bright">مؤسسة الشهر، {monthLabel(entry.month)}</p>
              <h2 id="month-title" className="text-h2">{featured.name}</h2>
              <p className="text-caption text-white/85">عدد المواهب المعروضة: {count}</p>
            </div>
            <ButtonLink href="/month" className="max-sm:w-full">موهوبو هذا الشهر</ButtonLink>
          </div>
        </section>
      )}

      <section className="shell section" aria-labelledby="brief-title">
        <h2 id="brief-title" className="sr-only">نبذة عن المنصة</h2>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 nav:grid-cols-4">
          {briefs.map((b) => (
            <li key={b.href} className="flex flex-col border-t-2 border-gold pt-3">
              <h3 className="text-h3 text-olive">{b.title}</h3>
              <p className="mb-1 mt-1">{b.text}</p>
              <TextLink href={b.href} className="mt-auto text-caption">{b.more}</TextLink>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-white" aria-labelledby="tracks-title">
        <div className="shell section">
          <SectionHead id="tracks-title" title="المسارات" link={{ href: "/tracks", label: "كل المحتوى" }} />
          <TrackList />
        </div>
      </section>

      <section className="shell section" aria-labelledby="talents-title">
        <SectionHead id="talents-title" title="من الموهوبين" link={{ href: "/talents", label: "كل الموهوبين" }} />
        <ul className="grid gap-3 sm:grid-cols-2 nav:grid-cols-4 nav:gap-4">
          {faces.map((t) => (
            <li key={t.slug} className="relative flex items-center gap-3.5 rounded-lg border border-line bg-white p-4 transition-colors hover:border-olive">
              <Avatar person={t} className="size-14" />
              <div className="min-w-0">
                <h3 className="font-semibold text-olive"><Link href={`/talents/${t.slug}`} className="after:absolute after:inset-0 after:rounded-lg">{t.name}</Link></h3>
                <p className="text-caption text-gold-ink">{fieldName(t.field)}</p>
              </div>
            </li>
          ))}
        </ul>
        {faces.some((t) => t.isDemo) && <SampleNote className="mt-3">الملفات المعروضة نماذج للعرض.</SampleNote>}
      </section>

      <section className="shell pb-8 md:pb-12" aria-labelledby="institutions-title">
        <SectionHead id="institutions-title" title="المؤسسات التعليمية" link={{ href: "/institutions", label: "كل المؤسسات" }} />
        <InstitutionGrid items={institutions.filter((i) => i.logo).slice(0, 6)} />
      </section>
    </>
  );
}
