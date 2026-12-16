export interface FileRule { accept: Record<string, string>; maxMb: number }

export const photoRule: FileRule = { accept: { "image/jpeg": "JPG", "image/png": "PNG", "image/webp": "WebP" }, maxMb: 5 };
export const projectRule: FileRule = { accept: { ...photoRule.accept, "application/pdf": "PDF" }, maxMb: 10 };

/** Detects the real type from the leading bytes; the extension and browser-reported type can be forged. */
export function sniffType(b: Uint8Array): string | null {
  const ascii = (from: number, to: number) => String.fromCharCode(...b.slice(from, to));
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b[0] === 0x89 && ascii(1, 4) === "PNG") return "image/png";
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "image/webp";
  if (ascii(0, 5) === "%PDF-") return "application/pdf";
  return null;
}

export const describeRule = (r: FileRule) => `${Object.values(r.accept).join("، ")}، بحجم أقصى ${r.maxMb} ميجابايت`;

export async function checkFile(file: File, rule: FileRule): Promise<string | null> {
  if (file.size === 0) return "الملف فارغ. اختر ملفًا آخر.";
  if (file.size > rule.maxMb * 1024 * 1024) return `حجم الملف أكبر من ${rule.maxMb} ميجابايت. اختر ملفًا أصغر.`;
  const type = sniffType(new Uint8Array(await file.slice(0, 16).arrayBuffer()));
  if (!type || !rule.accept[type]) return `نوع الملف غير مدعوم. الأنواع المقبولة: ${Object.values(rule.accept).join("، ")}.`;
  return null;
}
