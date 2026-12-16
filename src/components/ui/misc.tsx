import { ArrowLeft, ChevronLeft } from "lucide-react";
import clsx from "clsx";
import Link from "next/link";
import type { ReactNode } from "react";

export function InstagramIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" /><circle cx="12" cy="12" r="4.3" /><path d="M17.4 6.6h.01" />
    </svg>
  );
}

export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={clsx("link-arrow inline-flex min-h-11 items-center gap-1.5 font-semibold text-olive hover:underline hover:underline-offset-4", className)}>
      {children}<ArrowLeft className="size-4" aria-hidden="true" />
    </Link>
  );
}

/** One quiet line wherever sample content appears. */
export function SampleNote({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={clsx("text-caption text-ash", className)}>{children}</p>;
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="مسار التنقل">
      <ol className="flex flex-wrap items-center gap-x-1 text-caption text-ash">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1">
            {i > 0 && <ChevronLeft className="size-3.5" aria-hidden="true" />}
            {item.href ? <Link href={item.href} className="inline-block py-2 hover:text-olive hover:underline">{item.label}</Link> : <span aria-current="page" className="text-charcoal">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageIntro({ title, lead, crumbs, children }: { title: string; lead?: string; crumbs?: { label: string; href?: string }[]; children?: ReactNode }) {
  return (
    <header className="shell pb-5 pt-5 md:pb-7 md:pt-9">
      {crumbs && <Breadcrumbs items={crumbs} />}
      <h1 className="text-h1 text-olive">{title}</h1>
      {lead && <p className="mt-1.5 max-w-2xl text-ash">{lead}</p>}
      {children}
    </header>
  );
}

export function SectionHead({ id, title, link }: { id: string; title: string; link?: { href: string; label: string } }) {
  return (
    <div className="mb-3 flex min-h-11 items-center justify-between gap-4 md:mb-4">
      <h2 id={id} className="text-h2 text-olive">{title}</h2>
      {link && <TextLink href={link.href} className="shrink-0 text-caption">{link.label}</TextLink>}
    </div>
  );
}

export function EmptyState({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="rounded-lg border border-line bg-white px-5 py-9 text-center">
      <h3 className="text-h3 text-olive">{title}</h3>
      <p className="mx-auto mt-1 max-w-md text-ash">{children}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
