import type { Metadata } from "next";
import { Objectives, Process, VisionMission } from "@/components/home/sections";
import { OrbitMark } from "@/components/brand/art";
import { SectionHead } from "@/components/ui/misc";

export const metadata: Metadata = { title: "عن المبادرة", description: "رؤية ONEXT ورسالتها وأهدافها وآلية عملها." };

export default function AboutPage() {
  return (
    <>
      <header className="overflow-clip border-b border-line bg-white">
        <div className="shell grid items-center gap-x-14 gap-y-6 py-7 md:grid-cols-[1.7fr_1fr] md:py-11">
          <div>
            <h1 className="text-h1 text-olive">عن المبادرة</h1>
            <p className="mt-2 text-lead font-medium">مبادرة إعلامية طلابية تنافسية مستدامة، تستهدف طلبة مؤسسات التعليم العالي في سلطنة عُمان.</p>
            <p className="mt-3 text-ash">
              في عالم أصبحت فيه المنصات الرقمية وسيلة رئيسية للتواصل والتأثير، جاءت ONEXT لتكون شبكة إعلامية طلابية تجمع مؤسسات التعليم العالي في سلطنة عُمان، وتعمل على اكتشاف المواهب والإبداعات الطلابية وإبراز الإنجازات والمشاريع والقصص الملهمة.
            </p>
          </div>
          <OrbitMark className="mx-auto w-full max-w-72 max-md:hidden" />
        </div>
      </header>
      <div className="shell pt-6 md:pt-9">
        <h2 className="sr-only">الرؤية والرسالة</h2>
        <VisionMission />
      </div>
      <section className="shell section" aria-labelledby="objectives-title">
        <SectionHead id="objectives-title" title="الأهداف" />
        <Objectives />
      </section>
      <section className="border-t border-line bg-white" aria-labelledby="process-title">
        <div className="shell section">
          <SectionHead id="process-title" title="كيف تعمل المبادرة؟" />
          <Process detailed />
        </div>
      </section>
    </>
  );
}
