import type { AchievementType, Field, Track } from "@/lib/types";

export const tracks: Track[] = [
  {
    slug: "talents", name: "المواهب", latin: "Talents",
    summary: "اكتشاف الطلبة المتميزين في المجالات العلمية والفنية والإبداعية.",
    description: "ترشّح اللجان الإعلامية الطلبة من داخل مؤسساتهم، ويمكن لأي طالب أن يرشّح نفسه.",
    examples: ["المواهب التقنية", "المواهب الهندسية", "المواهب الفنية", "المواهب الأدبية", "المهارات القيادية والإبداعية"],
  },
  {
    slug: "achievements", name: "الإنجازات", latin: "Achievements",
    summary: "إبراز المشاريع والابتكارات والإنجازات الطلابية.",
    description: "يوثّق هذا المسار ما أنجزه الطلبة فعلًا: مشروعًا يعمل، أو بحثًا اكتمل، أو جائزة استُحقت.",
    examples: ["المشاريع الهندسية", "الاختراعات", "الأبحاث العلمية", "الجوائز والمسابقات", "المبادرات الطلابية"],
  },
  {
    slug: "stories", name: "القصص الملهمة", latin: "Inspiring Stories",
    summary: "تقديم قصص وتجارب طلابية تستحق أن تُروى.",
    description: "تجارب يرويها الطلبة عن بداياتهم والتحديات التي واجهوها.",
    examples: ["قصص النجاح", "التحديات والتغلب عليها", "التجارب البحثية", "الرحلات الريادية", "التجارب التطوعية"],
  },
  {
    slug: "campus-life", name: "الحياة الجامعية", latin: "Campus Life",
    summary: "توثيق الأنشطة والفعاليات والتجارب داخل مؤسسات التعليم العالي.",
    description: "تغطية الأندية والجماعات والفعاليات والمبادرات الطلابية.",
    examples: ["الفعاليات الطلابية", "الأندية والجماعات", "الأنشطة العلمية", "المبادرات المجتمعية", "التجارب الجامعية"],
  },
];

export const fields: Field[] = [
  { slug: "tech", name: "التقنية والبرمجة" },
  { slug: "engineering", name: "الهندسة والابتكار" },
  { slug: "science", name: "العلوم والبحث" },
  { slug: "arts", name: "الفنون والتصميم" },
  { slug: "literature", name: "الأدب والكتابة" },
  { slug: "leadership", name: "القيادة والمبادرة" },
  { slug: "media", name: "الإعلام وصناعة المحتوى" },
];

export const achievementTypes: { slug: AchievementType; name: string }[] = [
  { slug: "project", name: "مشروع" },
  { slug: "invention", name: "ابتكار أو اختراع" },
  { slug: "research", name: "بحث علمي" },
  { slug: "award", name: "جائزة أو مسابقة" },
  { slug: "initiative", name: "مبادرة طلابية" },
  { slug: "creative-work", name: "عمل إبداعي" },
];

export const studyLevels = ["السنة التأسيسية", "السنة الأولى", "السنة الثانية", "السنة الثالثة", "السنة الرابعة", "السنة الخامسة فأعلى", "دراسات عليا"];

export const trackBySlug = (slug: string) => tracks.find((t) => t.slug === slug);
export const fieldName = (slug: string) => fields.find((f) => f.slug === slug)?.name ?? slug;
export const achievementTypeName = (slug: string) => achievementTypes.find((a) => a.slug === slug)?.name ?? slug;
