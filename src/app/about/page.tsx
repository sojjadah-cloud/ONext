import type { Metadata } from "next";
import { Objectives, Process, VisionMission } from "@/components/home/sections";
import { PageIntro, SectionHead } from "@/components/ui/misc";
import { teams } from "@/data/initiative";

export const metadata: Metadata = { title: "عن المبادرة", description: "رؤية ONEXT ورسالتها وأهدافها وآلية عملها." };

export default function AboutPage() {
  return (
    <>
      <PageIntro title="عن المبادرة" lead="مبادرة إعلامية طلابية تنافسية مستدامة، تستهدف طلبة مؤسسات التعليم العالي في سلطنة عُمان." />
      <div className="shell">
        <p className="mb-6 max-w-3xl text-lead">
          في عالم أصبحت فيه المنصات الرقمية وسيلة رئيسية للتواصل والتأثير، جاءت ONEXT لتكون شبكة إعلامية طلابية تجمع مؤسسات التعليم العالي في سلطنة عُمان، وتعمل على اكتشاف المواهب والإبداعات الطلابية وإبراز الإنجازات والمشاريع والقصص الملهمة.
        </p>
        <h2 className="sr-only">الرؤية والرسالة</h2>
        <VisionMission />
      </div>
      <section className="shell section" aria-labelledby="objectives-title">
        <SectionHead id="objectives-title" title="الأهداف" />
        <Objectives />
      </section>
      <section className="border-y border-line bg-white" aria-labelledby="process-title">
        <div className="shell section">
          <SectionHead id="process-title" title="كيف تعمل المبادرة؟" />
          <Process detailed />
        </div>
      </section>
      <section className="shell section" aria-labelledby="teams-title">
        <SectionHead id="teams-title" title="الهيكل التنظيمي" />
        <div className="grid gap-4 md:grid-cols-2">
          {teams.map((t) => (
            <div key={t.name} className="rounded-lg border border-line bg-white p-5">
              <h3 className="text-h3 text-olive">{t.name}</h3>
              <p className="text-caption text-ash">{t.role}</p>
              <ul className="mt-3 list-disc space-y-1 ps-5 marker:text-gold">{t.duties.map((d) => <li key={d}>{d}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
