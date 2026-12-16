"use client";
import { FileText, Upload, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ErrorText } from "@/components/ui/field";
import { checkFile, describeRule, type FileRule } from "@/lib/files";

export function FileField({ name, label, rule, file, onChange }: { name: string; label: string; rule: FileRule; file: File | null; onChange: (f: File | null) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!file?.type.startsWith("image/")) return setPreview(null);
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  async function accept(next: File | undefined) {
    if (!next) return;
    const problem = await checkFile(next, rule);
    setError(problem);
    onChange(problem ? null : next);
    if (input.current) input.current.value = "";
  }

  return (
    <div>
      <p className="mb-1.5 font-medium">{label} <span className="font-normal text-ash">(اختياري)</span></p>
      <input ref={input} id={name} type="file" accept={Object.keys(rule.accept).join(",")} aria-describedby={`${name}-hint${error ? ` ${name}-error` : ""}`} aria-label={label} onChange={(e) => accept(e.target.files?.[0])} className="peer sr-only" />
      {file ? (
        <div className="flex min-h-20 items-center gap-3 rounded-md border border-olive bg-olive-mist p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {preview ? <img src={preview} alt="معاينة الصورة المختارة" className="size-14 rounded-sm object-cover" /> : <FileText className="size-10 text-olive" strokeWidth={1.4} aria-hidden="true" />}
          <div className="min-w-0 flex-1"><p dir="auto" className="truncate font-medium">{file.name}</p><p className="latin text-right text-caption text-ash">{file.size < 1024 * 1024 ? `${Math.ceil(file.size / 1024)} KB` : `${(file.size / 1024 / 1024).toFixed(1)} MB`}</p></div>
          <button type="button" aria-label={`إزالة ${file.name}`} onClick={() => onChange(null)} className="grid size-11 shrink-0 place-items-center rounded-md text-olive hover:bg-white"><X className="size-5" aria-hidden="true" /></button>
        </div>
      ) : (
        <label htmlFor={name} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); accept(e.dataTransfer.files[0]); }}
          className="flex min-h-20 items-center gap-3 rounded-md border border-dashed border-field bg-white p-3 transition-colors hover:border-olive hover:bg-olive-mist peer-focus-visible:outline-3 peer-focus-visible:outline-gold">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-olive-mist text-olive"><Upload className="size-5" aria-hidden="true" /></span>
          <span><span className="block font-semibold text-olive">اختر ملفًا أو اسحبه إلى هنا</span><span id={`${name}-hint`} className="text-caption text-ash">{describeRule(rule)}</span></span>
        </label>
      )}
      <ErrorText id={`${name}-error`}>{error}</ErrorText>
    </div>
  );
}
