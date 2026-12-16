"use client";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="shell py-16" role="alert">
      <h1 className="text-h1 text-olive">تعذّر عرض الصفحة</h1>
      <p className="mb-5 mt-2 text-ash">حدث خطأ غير متوقع. أعد المحاولة، وإن تكرر الخطأ فأخبرنا عبر إنستغرام.</p>
      <Button onClick={reset}>إعادة المحاولة</Button>
    </div>
  );
}
