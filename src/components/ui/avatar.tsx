import clsx from "clsx";
import Image from "next/image";
import type { Talent } from "@/lib/types";

/** The default portrait until an approved photo exists: a man with a kumma or a woman with a headscarf. */
export function Avatar({ person, className }: { person: Pick<Talent, "name" | "gender" | "photo">; className?: string }) {
  if (person.photo)
    return <span className={clsx("relative block shrink-0 overflow-hidden rounded-full", className)}><Image src={person.photo} alt={`صورة ${person.name}`} fill sizes="8rem" className="object-cover" /></span>;
  const male = person.gender === "male";
  return (
    <svg viewBox="0 0 96 96" className={clsx("block shrink-0 rounded-full", male ? "bg-olive-mist" : "bg-gold-mist", className)} aria-hidden="true">
      {male ? (
        <>
          <path d="M12 96c1-18 15-25 36-25s35 7 36 25Z" fill="#fff" />
          <path d="M39 58h18v13c0 6-18 6-18 0Z" fill="#d9ab85" />
          <path d="M31 34v10c0 14 8 22 17 22s17-8 17-22V34Z" fill="#e6bd98" />
          <path d="M30 38V24c0-8 36-8 36 0v14c-8-4-28-4-36 0Z" fill="#fff" />
          <path d="M30 33c8-4 28-4 36 0v5c-8-4-28-4-36 0Z" fill="var(--color-olive)" />
        </>
      ) : (
        <>
          <path d="M10 96c1-19 15-27 38-27s37 8 38 27Z" fill="var(--color-olive)" />
          <path d="M48 15c-17 0-24 12-24 28 0 13 1 24-3 32 14 8 40 8 54 0-4-8-3-19-3-32 0-16-7-28-24-28Z" fill="var(--color-olive-soft)" />
          <path d="M34 43c0-12 6-17 14-17s14 5 14 17c0 13-6 20-14 20s-14-7-14-20Z" fill="#e6bd98" />
        </>
      )}
    </svg>
  );
}
