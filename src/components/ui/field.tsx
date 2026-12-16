import { CircleAlert } from "lucide-react";
import clsx from "clsx";
import type { ComponentProps, ReactNode } from "react";

type Base = { name: string; label: string; hint?: string; error?: string; optional?: boolean; className?: string };

export function ErrorText({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return <p id={id} className="mt-1.5 flex items-start gap-1.5 text-caption font-medium text-danger"><CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{children}</p>;
}

export function Field({ name, label, hint, error, optional, className, children }: Base & { children: (a11y: { id: string; name: string; "aria-invalid"?: true; "aria-describedby"?: string; "aria-required"?: true }) => ReactNode }) {
  const described = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ");
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1 block font-medium">{label}{optional && <span className="font-normal text-ash"> (اختياري)</span>}</label>
      {children({ id: name, name, "aria-invalid": error ? true : undefined, "aria-describedby": described || undefined, "aria-required": optional ? undefined : true })}
      {hint && <p id={`${name}-hint`} className="mt-1 text-caption text-ash">{hint}</p>}
      <ErrorText id={`${name}-error`}>{error}</ErrorText>
    </div>
  );
}

export function TextField({ name, label, hint, error, optional, className, ltr, ...input }: Base & { ltr?: boolean } & Omit<ComponentProps<"input">, "name">) {
  return (
    <Field {...{ name, label, hint, error, optional, className }}>
      {(a11y) => <input {...a11y} {...input} dir={ltr ? "ltr" : undefined} className={clsx("control", ltr && "text-right placeholder:text-right")} />}
    </Field>
  );
}

export function TextArea({ name, label, hint, error, optional, className, max, ...input }: Base & { max: number; value: string } & Omit<ComponentProps<"textarea">, "name" | "value">) {
  return (
    <div className={className}>
      <Field {...{ name, label, hint, error, optional }}>
        {(a11y) => <textarea {...a11y} {...input} maxLength={max} className="control min-h-24 resize-y" />}
      </Field>
      <p className="latin mt-1 text-right text-caption text-ash" aria-hidden="true">{input.value.length} / {max}</p>
    </div>
  );
}

export function SelectField({ name, label, hint, error, optional, className, options, placeholder, ...input }: Base & { options: { value: string; label: string }[]; placeholder: string } & Omit<ComponentProps<"select">, "name">) {
  return (
    <Field {...{ name, label, hint, error, optional, className }}>
      {(a11y) => (
        <select {...a11y} {...input} className="control">
          <option value="">{placeholder}</option>
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      )}
    </Field>
  );
}
