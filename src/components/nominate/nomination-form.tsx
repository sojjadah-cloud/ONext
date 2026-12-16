"use client";
import { ArrowLeft, ArrowRight, Check, CircleCheck, Copy, LoaderCircle } from "lucide-react";
import clsx from "clsx";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { ErrorText, SelectField, TextArea, TextField } from "@/components/ui/field";
import { institutions } from "@/data/institutions";
import { fields, studyLevels, tracks } from "@/data/taxonomy";
import { photoRule, projectRule } from "@/lib/files";
import { emptyNomination, stepFields, validateNomination, type NominationErrors, type NominationInput } from "@/lib/nomination";
import { nominations, type StoredNomination } from "@/lib/nomination-store";
import { FileField } from "./file-field";
import { SavedNominations } from "./saved-nominations";

const steps = [
  { name: "البيانات", title: "البيانات الشخصية" },
  { name: "الموهبة", title: "بيانات الموهبة" },
  { name: "المرفقات", title: "المرفقات والروابط" },
  { name: "المراجعة", title: "المراجعة والموافقة" },
];
const DRAFT = "onext.nomination-draft.v1";
const opts = (list: { slug: string; name: string }[]) => list.map((x) => ({ value: x.slug, label: x.name }));

export function NominationForm() {
  const [values, setValues] = useState<NominationInput>(emptyNomination);
  const [errors, setErrors] = useState<NominationErrors>({});
  const [step, setStep] = useState(0);
  const [photo, setPhoto] = useState<File | null>(null);
  const [project, setProject] = useState<File | null>(null);
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState(false);
  const [done, setDone] = useState<StoredNomination | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const mounted = useRef(false);

  // A draft survives an accidental refresh, and disappears with the tab.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(DRAFT) ?? "null");
      if (saved) setValues((v) => ({ ...v, ...saved }));
    } catch { /* storage blocked or draft unreadable: start empty */ }
  }, []);
  useEffect(() => {
    if (values === emptyNomination) return;
    try { sessionStorage.setItem(DRAFT, JSON.stringify(values)); } catch { /* drafts are a convenience */ }
  }, [values]);
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "center" });
  }, [step, done]);

  const self = values.nominationType === "self";
  function set<K extends keyof NominationInput>(key: K, value: NominationInput[K]) {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }
  const bind = (name: keyof NominationInput) => ({
    name, value: values[name] as string, error: errors[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => set(name, e.target.value as never),
    onBlur: () => { if (values[name]) setErrors((e) => ({ ...e, [name]: validateNomination(values).errors[name] })); },
  });

  function focusFirstError(found: NominationErrors, at: number) {
    const first = stepFields[at].find((k) => found[k]);
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus());
  }
  function checkStep(at: number) {
    const all = validateNomination(values).errors;
    const found = Object.fromEntries(stepFields[at].filter((k) => all[k]).map((k) => [k, all[k]])) as NominationErrors;
    setErrors(found);
    if (!Object.keys(found).length) return true;
    focusFirstError(found, at);
    return false;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    if (step < steps.length - 1) { if (checkStep(step)) setStep(step + 1); return; }
    const { data, errors: found } = validateNomination(values);
    if (!data) {
      const at = stepFields.findIndex((keys) => keys.some((k) => found[k]));
      setErrors(found);
      if (at !== step) setStep(at);
      focusFirstError(found, at);
      return;
    }
    setSending(true);
    setFailure(false);
    try {
      setDone(await nominations.submit(data, [photo, project].filter((f) => f !== null)));
      sessionStorage.removeItem(DRAFT);
      setValues(emptyNomination);
      setPhoto(null);
      setProject(null);
    } catch {
      setFailure(true);
    } finally {
      setSending(false);
    }
  }

  if (done) return <Success record={done} headingRef={heading} onAgain={() => { setDone(null); setStep(0); }} />;

  const consents: [keyof NominationInput, React.ReactNode][] = [
    ["agreePrivacy", <>اطلعت على <Link href="/privacy" target="_blank" className="font-semibold text-olive underline underline-offset-4">سياسة الخصوصية</Link> وأوافق عليها.</>],
    ["agreeReview", "أوافق على مراجعة البيانات قبل النشر."],
    ["agreeAccuracy", "أقر بصحة المعلومات المقدمة."],
    ["agreeConsent", self ? "أوافق على نشر بياناتي وصوري بعد المراجعة." : "حصلت على موافقة صاحب الموهبة على نشر بياناته وصوره."],
  ];
  const summary = [
    ["الاسم", values.fullName], ["المؤسسة", values.institution], ["التخصص", values.major],
    ["المجال", fields.find((f) => f.slug === values.field)?.name], ["المسار", tracks.find((t) => t.slug === values.track)?.name], ["العنوان", values.title],
    ["المرفقات", [photo, project].filter(Boolean).map((f) => f!.name).join("، ") || "لا توجد"],
  ];

  return (
    <>
      <div className="rounded-lg border border-line bg-white">
        <ol className="grid grid-cols-4 border-b border-line" aria-label="مراحل الترشيح">
          {steps.map((s, i) => (
            <li key={s.name} aria-current={i === step ? "step" : undefined} className="relative">
              <button type="button" disabled={i >= step} onClick={() => setStep(i)} className={clsx("flex min-h-12 w-full items-center justify-center gap-1.5 px-1 py-2 text-caption", i === step ? "font-semibold text-olive" : i < step ? "text-olive hover:bg-olive-mist" : "text-ash")}>
                <span className={clsx("latin grid size-5.5 shrink-0 place-items-center rounded-full border text-[0.75rem] max-sm:hidden", i < step ? "border-olive bg-olive text-white" : i === step ? "border-gold bg-gold text-charcoal" : "border-field")}>
                  {i < step ? <Check className="size-3.5" aria-hidden="true" /> : i + 1}
                </span>
                {s.name}{i < step && <span className="sr-only">(مكتملة، العودة إليها)</span>}
              </button>
              <span className={clsx("absolute inset-x-0 -bottom-px h-0.5 origin-right bg-gold transition-transform duration-300", i <= step ? "scale-x-100" : "scale-x-0")} aria-hidden="true" />
            </li>
          ))}
        </ol>

        <form ref={form} onSubmit={onSubmit} noValidate className="p-4 sm:p-6">
          <h2 ref={heading} tabIndex={-1} className="text-h3 text-olive outline-none">{steps[step].title}</h2>

          <div key={step} className="mt-4 grid animate-rise gap-4 sm:grid-cols-2">
            {step === 0 && (
              <>
                <fieldset className="sm:col-span-2">
                  <legend className="mb-2 font-medium">هل ترشّح نفسك أم شخصًا آخر؟</legend>
                  <div className="grid grid-cols-2 gap-2.5">
                    {([["self", "نفسي"], ["other", "شخصًا آخر"]] as const).map(([v, label]) => (
                      <label key={v} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-field px-3 transition-colors hover:border-olive has-checked:border-olive has-checked:bg-olive-mist has-checked:font-semibold">
                        <input type="radio" name="nominationType" value={v} checked={values.nominationType === v} onChange={() => set("nominationType", v)} className="size-4.5 accent-olive" />{label}
                      </label>
                    ))}
                  </div>
                </fieldset>
                {!self && (
                  <>
                    <TextField {...bind("nominatorName")} label="اسم المرشِّح (اسمك)" autoComplete="name" maxLength={80} />
                    <TextField {...bind("nominatorContact")} label="وسيلة التواصل معك" hint="بريد إلكتروني أو رقم هاتف" ltr maxLength={160} />
                    <h3 className="border-t border-line pt-4 text-h4 text-olive sm:col-span-2">بيانات صاحب الموهبة</h3>
                  </>
                )}
                <TextField {...bind("fullName")} label="الاسم الكامل" autoComplete={self ? "name" : "off"} maxLength={80} />
                <SelectField {...bind("gender")} label="الجنس" placeholder="اختر" hint="لاختيار الصورة الرمزية عند عدم وجود صورة" options={[{ value: "male", label: "ذكر" }, { value: "female", label: "أنثى" }]} />
                <TextField {...bind("email")} label="البريد الإلكتروني" type="email" inputMode="email" ltr autoComplete={self ? "email" : "off"} hint="للتواصل فقط، ولا يظهر للعامة" maxLength={160} />
                <TextField {...bind("phone")} label="رقم الهاتف" optional type="tel" inputMode="tel" ltr autoComplete={self ? "tel" : "off"} maxLength={16} />
                <TextField {...bind("institution")} label="المؤسسة التعليمية" maxLength={120} list="institution-names" autoComplete="off" />
                <datalist id="institution-names">{institutions.map((i) => <option key={i.id} value={i.name} />)}</datalist>
                <TextField {...bind("major")} label="التخصص الأكاديمي" maxLength={80} />
                <SelectField {...bind("level")} label="المستوى الدراسي" placeholder="اختر المستوى" options={studyLevels.map((l) => ({ value: l, label: l }))} />
              </>
            )}
            {step === 1 && (
              <>
                <SelectField {...bind("field")} label="مجال الموهبة" placeholder="اختر المجال" options={opts(fields)} />
                <SelectField {...bind("track")} label="المسار المناسب" placeholder="اختر المسار" options={opts(tracks)} hint={tracks.find((t) => t.slug === values.track)?.summary} />
                <TextField {...bind("title")} label="عنوان الموهبة أو الإنجاز" maxLength={120} className="sm:col-span-2" />
                <TextArea {...bind("bio")} value={values.bio} label="نبذة تعريفية" hint="من هو صاحب الموهبة، وكيف بدأ؟" max={600} className="sm:col-span-2" />
                <TextArea {...bind("description")} value={values.description} label="وصف الإنجاز أو المشروع" hint="الفكرة، وطريقة التنفيذ، والنتيجة" max={1500} className="sm:col-span-2" />
                <TextField {...bind("skills")} label="أبرز المهارات" hint="افصل بين المهارات بفاصلة" maxLength={200} className="sm:col-span-2" />
                <TextArea {...bind("awards")} value={values.awards} label="الجوائز والمشاركات السابقة" optional max={600} className="sm:col-span-2" />
              </>
            )}
            {step === 2 && (
              <>
                <FileField name="photo" label="صورة شخصية" rule={photoRule} file={photo} onChange={setPhoto} />
                <FileField name="project" label="صورة أو ملف للمشروع" rule={projectRule} file={project} onChange={setProject} />
                <TextField {...bind("portfolioUrl")} label="رابط فيديو أو معرض أعمال" optional ltr type="url" inputMode="url" placeholder="https://" maxLength={300} />
                <TextField {...bind("profileUrl")} label="رابط LinkedIn أو حساب مهني" optional ltr type="url" inputMode="url" placeholder="https://" maxLength={300} />
              </>
            )}
            {step === 3 && (
              <>
                <dl className="divide-y divide-line rounded-md bg-sand px-4 sm:col-span-2">
                  {summary.map(([k, v]) => <div key={k} className="grid grid-cols-[6rem_1fr] gap-3 py-2"><dt className="text-ash">{k}</dt><dd dir="auto" className="min-w-0 break-words text-right font-medium">{v}</dd></div>)}
                </dl>
                <fieldset className="sm:col-span-2">
                  <legend className="mb-2 text-h4 text-olive">الموافقات</legend>
                  {consents.map(([name, label]) => (
                    <div key={name}>
                      <label className="flex min-h-11 cursor-pointer items-start gap-3 py-2">
                        <input type="checkbox" name={name} checked={values[name] as boolean} onChange={(e) => set(name, e.target.checked as never)} aria-invalid={errors[name] ? true : undefined} aria-describedby={errors[name] ? `${name}-error` : undefined} className="mt-1 size-5 shrink-0 accent-olive" />
                        <span>{label}</span>
                      </label>
                      <ErrorText id={`${name}-error`}>{errors[name]}</ErrorText>
                    </div>
                  ))}
                </fieldset>
              </>
            )}
          </div>

          {failure && <p role="alert" className="mt-6 rounded-md bg-danger-mist px-4 py-3 text-danger">لم يُحفظ الترشيح لأن التخزين في متصفحك ممتلئ أو معطّل. بياناتك ما زالت في النموذج، فعّل التخزين ثم أعد الإرسال.</p>}

          <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4">
            {step > 0 ? <Button variant="quiet" onClick={() => setStep(step - 1)}><ArrowRight className="size-5" aria-hidden="true" />السابق</Button> : <span />}
            <Button type="submit" disabled={sending} className="min-w-36 max-sm:grow">
              {step < 3 ? <>التالي<ArrowLeft className="size-5" aria-hidden="true" /></> : sending ? <><LoaderCircle className="size-5 animate-spin" aria-hidden="true" />جارٍ الإرسال</> : "إرسال الترشيح"}
            </Button>
          </div>
        </form>
      </div>
      {step === 0 && <SavedNominations />}
    </>
  );
}

function Success({ record, headingRef, onAgain }: { record: StoredNomination; headingRef: React.Ref<HTMLHeadingElement>; onAgain: () => void }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="animate-rise rounded-lg border border-line bg-white p-5 sm:p-8">
      <CircleCheck className="size-10 text-olive" strokeWidth={1.6} aria-hidden="true" />
      <h2 ref={headingRef} tabIndex={-1} className="mt-3 text-h1 text-olive outline-none">تم تسجيل الترشيح</h2>
      <p className="mt-1.5 max-w-xl">يخضع الترشيح للمراجعة قبل نشره، ولا تظهر بياناته للعامة قبل الموافقة عليه.</p>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-md bg-gold-mist px-4 py-3">
        <div><p className="text-caption text-ash">الرقم المرجعي</p><p className="latin text-h3 text-charcoal">{record.reference}</p></div>
        <Button variant="quiet" onClick={() => navigator.clipboard.writeText(record.reference).then(() => setCopied(true), () => {})}>
          {copied ? <Check className="size-5" aria-hidden="true" /> : <Copy className="size-5" aria-hidden="true" />}<span role="status">{copied ? "نُسخ الرقم" : "نسخ الرقم"}</span>
        </Button>
      </div>
      <p className="mt-4 max-w-xl text-caption text-ash">
        هذه نسخة أولية من المنصة: حُفظ الترشيح في متصفحك على هذا الجهاز فقط، ولم يُرسل إلى خادم.{record.attachments.length > 0 && " حُفظت أسماء المرفقات دون محتواها."}
      </p>
      <div className="mt-5 flex flex-wrap gap-3"><ButtonLink href="/talents">استعرض المواهب</ButtonLink><Button variant="outline" onClick={onAgain}>ترشيح جديد</Button></div>
    </div>
  );
}
