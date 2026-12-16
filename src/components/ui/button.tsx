import clsx from "clsx";
import Link from "next/link";
import type { ComponentProps } from "react";

const styles = {
  primary: "bg-gold text-charcoal hover:bg-gold-bright",
  outline: "border border-olive text-olive hover:bg-olive hover:text-white",
  quiet: "text-olive hover:bg-olive-mist",
  onDark: "border border-white/45 text-white hover:border-white hover:bg-white hover:text-olive-deep",
};
export type ButtonVariant = keyof typeof styles;

export const buttonClass = (variant: ButtonVariant = "primary", className?: string) =>
  clsx(
    "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-md px-5 py-2 text-body font-semibold",
    "transition duration-200 active:scale-[0.98] disabled:opacity-60",
    styles[variant], className,
  );

export function ButtonLink({ variant, className, ...props }: ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return <Link className={buttonClass(variant, className as string)} {...props} />;
}
export function Button({ variant, className, type = "button", ...props }: ComponentProps<"button"> & { variant?: ButtonVariant }) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />;
}
