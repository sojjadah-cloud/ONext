"use client";
import { Copy } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SelectField, TextArea } from "@/components/ui/field";
import { InstagramIcon } from "@/components/ui/misc";
import { site } from "@/data/site";

const topics = [
  { value: "institution", label: "انضمام مؤسسة تعليمية", text: "السلام عليكم، نرغب في انضمام مؤسستنا إلى مبادرة ONEXT.\nاسم المؤسسة: \nاسم منسق اللجنة: " },
  { value: "nomination", label: "استفسار عن ترشيح", text: "السلام عليكم، لدي استفسار عن ترشيح.\nالرقم المرجعي: \nالاستفسار: " },
  { value: "data", label: "تعديل بيانات منشورة أو حذفها", text: "السلام عليكم، أرغب في تعديل أو حذف بيانات منشورة.\nرابط الملف: \nالمطلوب: " },
  { value: "partnership", label: "تعاون إعلامي", text: "السلام عليكم، نرغب في التعاون مع مبادرة ONEXT.\nالجهة: \nفكرة التعاون: " },
];

/** No server yet, so this prepares the message and hands it to Instagram instead of pretending to send it. */
export function ContactComposer({ initialTopic }: { initialTopic?: string }) {
  const first = topics.find((t) => t.value === initialTopic) ?? topics[0];
  const [topic, setTopic] = useState(first.value);
  const [message, setMessage] = useState(first.text);
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("نُسخت الرسالة. افتح المحادثة والصقها هناك.");
    } catch {
      setStatus("تعذّر النسخ. حدّد النص وانسخه يدويًا.");
    }
  }
  return (
    <div className="rounded-lg border border-line bg-white p-4 sm:p-6">
      <h2 className="text-h3 text-olive">جهّز رسالتك</h2>
      <p className="mt-1 text-ash">اختر الموضوع وأكمل النص، ثم انسخه وأرسله عبر إنستغرام.</p>
      <div className="mt-4 space-y-4">
        <SelectField name="topic" label="الموضوع" placeholder="اختر الموضوع" options={topics} value={topic}
          onChange={(e) => { const t = topics.find((x) => x.value === e.target.value) ?? topics[0]; setTopic(t.value); setMessage(t.text); setStatus(""); }} />
        <TextArea name="message" label="نص الرسالة" max={800} rows={6} value={message} onChange={(e) => setMessage(e.target.value)} />
      </div>
      <div className="mt-4 flex gap-2.5">
        <Button onClick={copy} className="max-sm:flex-1 max-sm:px-3"><Copy className="size-5" aria-hidden="true" />انسخ الرسالة</Button>
        <a href={site.instagram.dm} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-olive px-4 max-sm:flex-1 font-semibold text-olive transition hover:bg-olive hover:text-white"><InstagramIcon />افتح المحادثة</a>
      </div>
      <p role="status" className="mt-2 min-h-6 text-caption font-medium text-olive">{status}</p>
    </div>
  );
}
