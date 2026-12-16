import { Building2, Clapperboard, GraduationCap, Infinity as Sustain, Lightbulb, Network, Target, Trophy } from "lucide-react";
import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { TrackArt, trackTheme } from "@/components/brand/art";
import { mission, objectives, places, processSteps, vision } from "@/data/initiative";
import { tracks } from "@/data/taxonomy";
import type { Institution } from "@/lib/types";

export function VisionMission() {
  return (
    <div className="grid gap-5 rounded-lg bg-olive p-5 text-white md:grid-cols-2 md:gap-10 md:p-8">
      {[["الرؤية", vision], ["الرسالة", mission]].map(([title, text], i) => (
        <div key={title} className={i ? "border-white/25 max-md:border-t max-md:pt-5 md:border-s md:ps-10" : ""}>
          <h3 className="text-h3 text-gold-bright">{title}</h3>
          <p className="mt-1.5 text-white/90">{text}</p>
        </div>
      ))}
    </div>
  );
}

export function TrackList({ heading: Title = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <ul className="grid grid-cols-2 gap-3 nav:grid-cols-4 nav:gap-4">
      {tracks.map((t) => {
        const theme = trackTheme[t.slug];
        return (
          <li key={t.slug}>
            <Link href={`/tracks/${t.slug}`} style={{ "--track-accent": theme.accent } as React.CSSProperties}
              className={clsx("orbit-corner group flex h-full flex-col justify-between gap-5 p-4 md:p-5", theme.card)}>
              <div>
                <Title className="text-h3">{t.name}</Title>
                <p className="mt-1 text-caption opacity-90">{t.summary}</p>
              </div>
              <TrackArt track={t.slug} className={clsx("w-20 self-end transition-transform duration-300 group-hover:scale-105 md:w-28", theme.art)} />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

const icons = { discover: Target, highlight: Lightbulb, produce: Clapperboard, network: Network, compete: Trophy, campus: GraduationCap, sustain: Sustain };

export function Objectives() {
  return (
    <ul className="grid gap-x-10 sm:grid-cols-2">
      {objectives.map(({ icon, text }) => {
        const Icon = icons[icon];
        return <li key={icon} className="flex items-center gap-3 border-b border-line py-3"><Icon className="size-5 shrink-0 text-gold-ink" strokeWidth={1.7} aria-hidden="true" />{text}</li>;
      })}
    </ul>
  );
}

/** Seven numbered stages on one straight line, read right to left; a vertical line on phones. */
export function Process({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className="nav:grid nav:grid-cols-7">
      {processSteps.map((step, i) => (
        <li key={step.title} className="relative flex gap-3.5 pb-5 last:pb-0 nav:block nav:pb-0 nav:pe-4">
          {i < processSteps.length - 1 && <span className="absolute bottom-0 start-4 top-8 w-px bg-gold nav:bottom-auto nav:end-0 nav:start-8 nav:top-4 nav:h-px nav:w-auto" aria-hidden="true" />}
          <span className="latin relative grid size-8 shrink-0 place-items-center rounded-full bg-olive text-caption font-semibold text-white">{i + 1}</span>
          <div className="pt-1 nav:pt-3">
            <h3 className="text-h4 nav:text-caption nav:font-semibold">{step.title}</h3>
            {detailed && <p className="mt-0.5 text-caption text-ash">{step.detail}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Four places in each of four tracks, left open until results exist. */
export function ResultsBoard() {
  return (
    <div className="relative overflow-x-auto rounded-lg border border-line bg-white">
      <table className="w-full border-collapse text-caption">
        <caption className="sr-only">النتائج السنوية حسب المسار والمركز، ولم تُعلن بعد</caption>
        <thead>
          <tr className="text-ash">
            <th scope="col" className="py-3 pe-1 ps-4 text-start font-medium">المسار</th>
            {places.map((p) => <th key={p} scope="col" className="px-1 py-3 font-medium">{p}</th>)}
          </tr>
        </thead>
        <tbody>
          {tracks.map((t) => (
            <tr key={t.slug} className="border-t border-line">
              <th scope="row" className="whitespace-nowrap py-3 pe-1 ps-4 text-start font-semibold text-olive">{t.name}</th>
              {places.map((p) => <td key={p} className="px-1 py-3 text-center text-ash"><span aria-hidden="true">-</span><span className="sr-only">لم يُعلن بعد</span></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function InstitutionLogo({ institution, className = "h-12" }: { institution: Institution; className?: string }) {
  return institution.logo
    ? <Image src={institution.logo} alt="" width={200} height={200} className={clsx("w-auto max-w-full object-contain", className)} />
    : <span className={clsx("grid aspect-square shrink-0 place-items-center rounded-full bg-olive-mist text-olive", className)}><Building2 className="size-1/2" strokeWidth={1.6} aria-hidden="true" /></span>;
}

export function InstitutionGrid({ items }: { items: Institution[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 nav:grid-cols-6">
      {items.map((i) => (
        <li key={i.id}>
          <Link href={`/institutions/${i.id}`} className="flex h-full flex-col items-center gap-2.5 rounded-lg border border-line bg-white px-2.5 py-4 text-center transition-colors hover:border-olive">
            <InstitutionLogo institution={i} className="h-14" />
            <span className="text-caption font-semibold text-olive">{i.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
