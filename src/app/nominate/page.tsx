import { EyeOff, ListChecks, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { leave } from "./actions";
import { AccessForm } from "@/components/nominate/access-form";
import { Button } from "@/components/ui/button";
import { hasAccess } from "@/lib/access";
import { NominationForm } from "@/components/nominate/nomination-form";
import { PageIntro } from "@/components/ui/misc";

export const metadata: Metadata = { title: "التسجيل", robots: { index: false } };

const notes = [
  { icon: ListChecks, text: "يراجع الفريق كل ترشيح قبل نشره." },
  { icon: EyeOff, text: "البريد ورقم الهاتف للتواصل فقط، ولا يظهران للعامة." },
  { icon: ShieldCheck, text: "لا تُنشر صورة أو ملف دون موافقة صاحب الموهبة." },
];

export default async function NominatePage() {
  if (!(await hasAccess())) return <div className="shell py-10 md:py-16"><AccessForm /></div>;
  return (
    <>
      <PageIntro title="هل تعرف موهبة تستحق أن تُكتشف؟"
        lead="ساعدنا في إبراز المواهب الطلابية العُمانية. رشّح نفسك أو أحد المبدعين من طلبة مؤسسات التعليم العالي، ودعنا نمنح إنجازاته المساحة التي يستحقها." />
      <div className="shell grid gap-6 pb-12 nav:grid-cols-[1fr_17rem]">
        <div className="min-w-0"><NominationForm /></div>
        <aside className="space-y-3">
          <div className="rounded-lg bg-olive-mist p-5">
            <h2 className="text-h3 text-olive">ماذا يحدث بعد الترشيح؟</h2>
            <ul className="mt-3 space-y-3">
              {notes.map(({ icon: Icon, text }) => <li key={text} className="flex gap-2.5 text-caption"><Icon className="mt-0.5 size-4.5 shrink-0 text-gold-ink" strokeWidth={1.6} aria-hidden="true" /><span>{text}</span></li>)}
            </ul>
          </div>
          <form action={leave}><Button type="submit" variant="quiet" className="w-full">خروج من التسجيل</Button></form>
        </aside>
      </div>
    </>
  );
}
