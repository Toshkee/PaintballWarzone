import type { CSSProperties, Ref } from "react";

type SplatProps = {
  seed: number;
  className?: string;
  style?: CSSProperties;
  ref?: Ref<SVGSVGElement>;
} & { [key: `data-${string}`]: string | boolean | undefined };

/** Deterministički pseudo-slučajni broj 0–1, isti na svakom buildu. */
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

/**
 * Fleka boje: nepravilan krug sa kracima i nekoliko kapljica okolo.
 * Crta se u currentColor, pa boju daje roditelj (text-paint-orange i sl.).
 */
export function Splat({ seed, className, style, ref, ...data }: SplatProps) {
  const points = 18;
  const coords: [number, number][] = [];
  for (let i = 0; i < points; i++) {
    const angle = (i / points) * Math.PI * 2;
    const spike = i % 2 === 0 ? 0.55 + rand(seed + i) * 0.45 : 0.32 + rand(seed + i) * 0.12;
    coords.push([50 + Math.cos(angle) * 46 * spike, 50 + Math.sin(angle) * 46 * spike]);
  }
  // Glatka linija kroz tačke: kontrolna tačka je tačka, kraj je sredina do sljedeće.
  const mid = (a: [number, number], b: [number, number]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = mid(coords[points - 1], coords[0]);
  let d = `M${start[0].toFixed(1)} ${start[1].toFixed(1)}`;
  for (let i = 0; i < points; i++) {
    const p = coords[i];
    const m = mid(p, coords[(i + 1) % points]);
    d += ` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
  }

  const drops = Array.from({ length: 5 }, (_, i) => {
    const angle = rand(seed * 3 + i) * Math.PI * 2;
    const dist = 38 + rand(seed * 5 + i) * 10;
    return {
      cx: 50 + Math.cos(angle) * dist,
      cy: 50 + Math.sin(angle) * dist,
      r: 1 + rand(seed * 7 + i) * 2.4,
    };
  });

  return (
    <svg ref={ref} viewBox="0 0 100 100" className={className} style={style} aria-hidden="true" focusable="false" {...data}>
      <path d={d} fill="currentColor" />
      {drops.map((drop, i) => (
        <circle key={i} cx={drop.cx.toFixed(1)} cy={drop.cy.toFixed(1)} r={drop.r.toFixed(1)} fill="currentColor" />
      ))}
    </svg>
  );
}
