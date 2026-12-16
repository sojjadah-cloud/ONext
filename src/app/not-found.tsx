import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="shell py-16 text-center md:py-24">
      <h1 className="text-h1 text-olive">الصفحة غير موجودة</h1>
      <p className="mt-1.5 text-ash">تأكد من الرابط، أو ابدأ من إحدى الصفحتين.</p>
      <div className="mt-5 flex justify-center gap-3"><ButtonLink href="/talents">استعرض المواهب</ButtonLink><ButtonLink href="/" variant="outline">الرئيسية</ButtonLink></div>
    </div>
  );
}
