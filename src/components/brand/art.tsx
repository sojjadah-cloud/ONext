import clsx from "clsx";
import type { TrackSlug } from "@/lib/types";

/** Geometry taken from the logo: one ellipse tilted 25°, heavier at the front than at the back. */
const ellipse = (a: number, b: number, cy = 0) => `M${-a},${cy}A${a},${b} 0 1 1 ${a},${cy}A${a},${b} 0 1 1 ${-a},${cy}Z`;
const RING = ellipse(340, 94) + ellipse(318, 73, -7);
const PATH = ellipse(330, 82, -2);

function gearTeeth(count: number, inner: number, outer: number) {
  return Array.from({ length: count }, (_, i) => {
    const at = (r: number, deg: number) => {
      const a = ((i * 360) / count + deg) * (Math.PI / 180);
      return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`;
    };
    return `M${at(inner, -9.5)}L${at(outer, -6.5)}A${outer},${outer} 0 0 1 ${at(outer, 6.5)}L${at(inner, 9.5)}Z`;
  }).join("");
}
const TEETH = gearTeeth(14, 186, 222);

/** Gear, O and interlaced orbit from the logo. Decorative. */
export function OrbitMark({ className, halo = "#fff" }: { className?: string; halo?: string }) {
  const travellers = [0, -14, -29].map((delay, i) => (
    <circle key={delay} r={i ? 6 : 9} fill={i ? "var(--color-olive)" : "var(--color-gold)"} stroke={halo} strokeWidth={4}
      style={{ offsetPath: `path("${PATH}")`, animation: `travel 42s linear ${delay}s infinite` }} />
  ));
  return (
    <svg viewBox="-345 -232 690 464" className={clsx("overflow-visible", className)} aria-hidden="true">
      <defs>
        <clipPath id="orbit-back"><rect x="-400" y="-200" width="800" height="206" /></clipPath>
        <clipPath id="orbit-front"><rect x="-400" y="-2" width="800" height="200" /></clipPath>
      </defs>
      <g transform="rotate(-25)" clipPath="url(#orbit-back)">
        <path d={RING} fillRule="evenodd" fill="var(--color-gold)" />
        {travellers}
      </g>
      <g className="animate-spin-slow" fill="var(--color-olive)">
        <path d={TEETH} />
        <circle r="181" fill="none" stroke="var(--color-olive)" strokeWidth="20" />
      </g>
      <circle r="171" fill={halo} />
      <path d="M0-157A157 157 0 1 1 0 157A157 157 0 1 1 0-157ZM0-84A84 84 0 1 0 0 84A84 84 0 1 0 0-84Z" fill="var(--color-olive)" />
      <g transform="rotate(-25)" clipPath="url(#orbit-front)">
        <path d={RING} fillRule="evenodd" fill="var(--color-gold)" stroke={halo} strokeWidth="16" paintOrder="stroke" />
        {travellers}
      </g>
    </svg>
  );
}

const square = (r: number) => `M${-r},${-r}H${r}V${r}H${-r}Z`;

export function TrackArt({ track, className }: { track: TrackSlug; className?: string }) {
  const art: Record<TrackSlug, React.ReactNode> = {
    talents: (
      <g fill="none" stroke="currentColor" strokeWidth="4" transform="translate(150 150)">
        {[38, 68, 98].map((r, i) => <g key={r} opacity={1 - i * 0.28}><path d={square(r)} /><path d={square(r)} transform="rotate(45)" /></g>)}
        <circle r="17" fill="var(--track-accent)" stroke="none" />
      </g>
    ),
    achievements: (
      <g>
        {[0, 1, 2, 3].map((i) => <rect key={i} x={30 + i * 62} y={236 - i * 42} width="44" height={40 + i * 42} fill="currentColor" opacity={0.28 + i * 0.16} />)}
        <path d="M14 214 236 46" stroke="var(--track-accent)" strokeWidth="11" /><path d="M276 16l-76 24 46 60z" fill="var(--track-accent)" />
      </g>
    ),
    stories: (
      <g fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round">
        <path d="M150 78C112 46 60 46 22 62V238C60 222 112 222 150 254C188 222 240 222 278 238V62C240 46 188 46 150 78ZM150 78V254" strokeLinejoin="round" />
        {[104, 136, 168].map((y) => <path key={y} d={`M176 ${y}C200 ${y - 12} 226 ${y - 14} 252 ${y - 10}`} opacity=".5" />)}
        <path d="M124 104C100 92 74 90 48 94M124 136C100 124 74 122 48 126" stroke="var(--track-accent)" strokeWidth="8" />
      </g>
    ),
    "campus-life": (
      <g fill="none" stroke="currentColor" strokeWidth="6">
        {[0, 1, 2].map((i) => <path key={i} d={`M${18 + i * 92} 262V156A40 40 0 0 1 ${98 + i * 92} 156V262`} />)}
        {[0, 1, 2].map((i) => <path key={i} d={`M${34 + i * 92} 262V160A24 24 0 0 1 ${82 + i * 92} 160V262`} opacity=".4" />)}
        <path d="M4 264H296M10 96V74H42V96H70V74H102V96H134V74H166V96H198V74H230V96H258V74H290V96V264M10 96V264" />
        <path d="M150 74V14" /><path d="M150 14H214L198 31 214 48H150Z" fill="var(--track-accent)" stroke="none" />
      </g>
    ),
  };
  return <svg viewBox="0 0 300 300" className={className} aria-hidden="true">{art[track]}</svg>;
}

export const trackTheme: Record<TrackSlug, { card: string; art: string; accent: string }> = {
  talents: { card: "bg-olive text-white", art: "text-olive-mist/80", accent: "var(--color-gold-bright)" },
  achievements: { card: "bg-gold text-charcoal", art: "text-olive-deep", accent: "#fff" },
  stories: { card: "bg-olive-mist text-charcoal", art: "text-olive", accent: "var(--color-gold)" },
  "campus-life": { card: "bg-charcoal text-white", art: "text-olive-mist/80", accent: "var(--color-gold-bright)" },
};
