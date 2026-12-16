import type { Metadata } from "next";
import { ContactComposer } from "@/components/contact-composer";
import { InstagramIcon, PageIntro } from "@/components/ui/misc";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "تواصل معنا", description: "تواصل مع فريق ONEXT عبر الحساب الرسمي." };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string | string[] }> }) {
  const { topic } = await searchParams;
  return (
    <div className="mx-auto max-w-2xl">
      <div className="text-center">
      <PageIntro title="تواصل معنا" lead="للاستفسار عن المبادرة، أو انضمام مؤسستك، أو متابعة ترشيح.">
        <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold text-olive hover:underline">
          <InstagramIcon /><span className="latin">{site.instagram.handle}</span><span className="sr-only">على إنستغرام، يفتح في نافذة جديدة</span>
        </a>
        {site.email && <a href={`mailto:${site.email}`} className="latin ms-6 font-semibold text-olive hover:underline">{site.email}</a>}
      </PageIntro>
      </div>
      <div className="shell pb-12"><ContactComposer initialTopic={typeof topic === "string" ? topic : undefined} /></div>
    </div>
  );
}
