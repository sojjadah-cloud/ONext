"use client";
import { LockKeyhole } from "lucide-react";
import { useActionState } from "react";
import { enter } from "@/app/nominate/actions";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/field";
import { TextLink } from "@/components/ui/misc";

export function AccessForm() {
  const [error, action, pending] = useActionState(enter, null);
  return (
    <div className="mx-auto max-w-sm rounded-lg border border-line bg-white p-5 sm:p-7">
      <LockKeyhole className="size-8 text-gold-ink" strokeWidth={1.6} aria-hidden="true" />
      <h1 className="mt-3 text-h1 text-olive">التسجيل</h1>
      <p className="mt-1 text-ash">هذا القسم مخصص لتسجيل المواهب. أدخل كلمة المرور للمتابعة.</p>
      <form action={action} className="mt-5 space-y-4" noValidate>
        <TextField name="password" label="كلمة المرور" type="password" ltr autoComplete="current-password" maxLength={200} error={error ?? undefined} />
        <Button type="submit" disabled={pending} className="w-full">{pending ? "جارٍ التحقق" : "دخول"}</Button>
      </form>
      <TextLink href="/contact?topic=nomination" className="mt-2 text-caption">طلب كلمة المرور</TextLink>
    </div>
  );
}
