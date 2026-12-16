import { z } from "zod";

/**
 * Single source of truth for nomination rules. It has no browser dependency,
 * so the future API route must run the same schema before writing to the database.
 */

/** Drops control and bidi-override characters that could disguise content in a review queue. */
const clean = (v: string) => v.replace(/[\u0000-\u0009\u000B-\u001F\u007F‪-‮⁦-⁩]/g, "").trim();

const text = (min: number, max: number, required: string) =>
  z.string().transform(clean).pipe(
    z.string().min(1, required).min(min, `النص قصير. الحد الأدنى ${min} حرفًا`).max(max, `النص طويل. الحد الأقصى ${max} حرف`),
  );
const optionalText = (max: number) => z.string().transform(clean).pipe(z.string().max(max, `النص طويل. الحد الأقصى ${max} حرف`));

const isWebUrl = (v: string) => {
  try { return ["https:", "http:"].includes(new URL(v).protocol); } catch { return false; }
};
const optionalUrl = z.string().transform(clean).pipe(
  z.string().max(300, "الرابط طويل جدًا").refine((v) => !v || isWebUrl(v), "اكتب الرابط كاملًا، مثل https://example.com"),
);
const emailRule = z.email("تحقق من البريد، مثل name@example.com").max(160);
const phoneRule = /^\+?[0-9 ]{8,16}$/;
const agreed = (message: string) => z.boolean().refine((v) => v, message);
const pick = (message: string) => z.string().min(1, message);

const schema = z.object({
  nominationType: z.enum(["self", "other"], "اختر صفة الترشيح"),
  nominatorName: optionalText(80),
  nominatorContact: optionalText(160),

  fullName: text(5, 80, "اكتب الاسم الكامل"),
  email: z.string().transform(clean).pipe(z.string().min(1, "اكتب البريد الإلكتروني").pipe(emailRule)),
  gender: z.enum(["male", "female"], "اختر الجنس"),
  phone: z.string().transform(clean).pipe(z.string().refine((v) => !v || phoneRule.test(v), "اكتب الرقم بالأرقام فقط، من 8 إلى 16 خانة")),
  institution: text(3, 120, "اكتب اسم المؤسسة التعليمية"),
  major: text(2, 80, "اكتب التخصص الأكاديمي"),
  level: pick("اختر المستوى الدراسي"),

  field: pick("اختر مجال الموهبة"),
  track: pick("اختر المسار المناسب"),
  title: text(5, 120, "اكتب عنوانًا للموهبة أو الإنجاز"),
  bio: text(30, 600, "اكتب نبذة تعريفية"),
  description: text(30, 1500, "اكتب وصفًا للإنجاز أو المشروع"),
  skills: text(2, 200, "اكتب مهارة واحدة على الأقل"),
  awards: optionalText(600),

  portfolioUrl: optionalUrl,
  profileUrl: optionalUrl,

  agreePrivacy: agreed("يلزم الموافقة على سياسة الخصوصية"),
  agreeReview: agreed("يلزم الموافقة على مراجعة البيانات قبل النشر"),
  agreeAccuracy: agreed("يلزم الإقرار بصحة المعلومات"),
  agreeConsent: agreed("يلزم وجود موافقة صاحب الموهبة"),
});

/** The form starts with no gender selected, so the raw input also allows an empty value. */
export type NominationInput = Omit<z.input<typeof schema>, "gender"> & { gender: "" | "male" | "female" };
export type NominationData = z.output<typeof schema>;
export type NominationErrors = Partial<Record<keyof NominationInput, string>>;

export const emptyNomination: NominationInput = {
  nominationType: "self", nominatorName: "", nominatorContact: "",
  fullName: "", gender: "", email: "", phone: "", institution: "", major: "", level: "",
  field: "", track: "", title: "", bio: "", description: "", skills: "", awards: "",
  portfolioUrl: "", profileUrl: "",
  agreePrivacy: false, agreeReview: false, agreeAccuracy: false, agreeConsent: false,
};

export const stepFields: (keyof NominationInput)[][] = [
  ["nominationType", "nominatorName", "nominatorContact", "fullName", "gender", "email", "phone", "institution", "major", "level"],
  ["field", "track", "title", "bio", "description", "skills", "awards"],
  ["portfolioUrl", "profileUrl"],
  ["agreePrivacy", "agreeReview", "agreeAccuracy", "agreeConsent"],
];

export function validateNomination(input: NominationInput): { data?: NominationData; errors: NominationErrors } {
  const errors: NominationErrors = {};
  const result = schema.safeParse(input);
  if (!result.success) {
    for (const issue of result.error.issues) {
      const key = issue.path[0] as keyof NominationInput;
      errors[key] ??= issue.message;
    }
  }
  if (input.nominationType === "other") {
    const contact = clean(input.nominatorContact);
    if (clean(input.nominatorName).length < 3) errors.nominatorName ??= "اكتب اسم الشخص المرشِّح";
    if (!contact) errors.nominatorContact ??= "اكتب بريدًا أو رقم هاتف للتواصل";
    else if (!phoneRule.test(contact) && !emailRule.safeParse(contact).success)
      errors.nominatorContact ??= "اكتب بريدًا إلكترونيًا أو رقم هاتف صحيحًا";
  }
  return Object.keys(errors).length ? { errors } : { data: result.data, errors };
}

export function createReference(now = new Date()): string {
  // No 0/O or 1/I, so a reference can be read aloud without mistakes.
  const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return `ONX-${now.getFullYear()}-${Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("")}`;
}
