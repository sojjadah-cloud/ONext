import Link from "next/link";
import { InstagramIcon } from "@/components/ui/misc";
import { footerNav, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white text-caption text-ash">
      <div className="shell py-3">
        <nav aria-label="روابط التذييل">
          <ul className="flex flex-wrap items-center gap-x-5 max-sm:justify-center">
            {footerNav.map((l) => <li key={l.href}><Link href={l.href} className="inline-block py-1.5 hover:text-olive hover:underline">{l.label}</Link></li>)}
          </ul>
        </nav>
        <div className="flex flex-wrap items-center justify-between gap-x-6 max-sm:justify-center">
          <p className="latin">© {new Date().getFullYear()} {site.name}</p>
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1.5 font-medium text-olive hover:underline">
            <InstagramIcon className="size-4" /><span className="latin">{site.instagram.handle}</span><span className="sr-only">على إنستغرام، يفتح في نافذة جديدة</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
