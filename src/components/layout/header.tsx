"use client";
import { LockKeyhole, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { InstagramIcon } from "@/components/ui/misc";
import { ButtonLink } from "@/components/ui/button";
import { mainNav, site } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => menu.current?.close(), [pathname]);

  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const logo = (
    <Link href="/" aria-label="ONEXT، الصفحة الرئيسية" className="shrink-0">
      <Image src="/brand/onext-wordmark.png" alt="ONEXT" width={664} height={190} priority className="h-auto w-27 md:w-32" />
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="shell flex h-14 items-center justify-between gap-5 md:h-16">
        {logo}
        <nav aria-label="التنقل الرئيسي" className="hidden nav:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="relative block px-3 py-3 text-caption font-medium text-charcoal transition-colors after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:origin-right after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:text-olive hover:after:scale-x-100 aria-[current=page]:font-semibold aria-[current=page]:text-olive aria-[current=page]:after:scale-x-100">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <ButtonLink href="/nominate" variant="outline" className="max-sm:hidden"><LockKeyhole className="size-4" aria-hidden="true" />التسجيل</ButtonLink>
          <button type="button" aria-label="فتح القائمة" aria-haspopup="dialog" onClick={() => menu.current?.showModal()} className="-me-2.5 grid size-11 place-items-center rounded-md text-olive hover:bg-olive-mist nav:hidden">
            <Menu className="size-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog ref={menu} aria-label="القائمة" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="drawer fixed inset-y-0 end-0 start-auto m-0 h-dvh max-h-none w-[min(18rem,80vw)] bg-paper text-charcoal">
        <div className="flex h-full flex-col overflow-y-auto p-5">
          <div className="flex items-center justify-between">
            {logo}
            <button type="button" aria-label="إغلاق القائمة" onClick={() => menu.current?.close()} className="grid size-12 place-items-center rounded-md text-olive hover:bg-olive-mist">
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="قائمة الهاتف" className="mt-3">
            <ul>
              {mainNav.map((item) => (
                <li key={item.href} className="border-b border-line">
                  <Link href={item.href} onClick={() => menu.current?.close()} aria-current={isCurrent(item.href) ? "page" : undefined}
                    className="block py-3 text-h4 aria-[current=page]:text-gold-ink">{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto grid gap-3 pt-8">
            <ButtonLink href="/nominate" variant="outline" onClick={() => menu.current?.close()}><LockKeyhole className="size-4" aria-hidden="true" />التسجيل</ButtonLink>
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center gap-2 text-caption text-olive">
              <InstagramIcon /><span className="latin">{site.instagram.handle}</span>
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
