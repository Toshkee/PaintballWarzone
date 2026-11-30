/*
 * Fleke boje kao SVG putanje. Privremene: kad vlasnik pošalje fotografije
 * pravih pogodaka sa terena (bijela ploča, sve boje), ovo se mijenja njima.
 *
 * Fleka = jezgro koje se malo talasa + tanki krakovi u smjeru udarca +
 * kapljice okolo. Isti `seed` uvijek daje isti oblik, pa se strana statički
 * iscrta bez skakanja.
 */

export type SplatOptions = {
  /** Poluprečnik jezgra u jedinicama 200 × 200 okvira. */
  core?: number;
  /** Koliko daleko idu krakovi (1 = normalno). */
  reach?: number;
  /** Broj krakova. */
  spikes?: number;
  /** Broj kapljica okolo. */
  droplets?: number;
  /** Smjer udarca u stepenima; krakovi i kapljice su duži na tu stranu. */
  direction?: number;
};

function random(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const TAU = Math.PI * 2;
const between = (a: number, b: number) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
const n1 = (v: number) => Math.round(v * 10) / 10;

function circle(cx: number, cy: number, r: number) {
  return `M${n1(cx - r)} ${n1(cy)}a${n1(r)} ${n1(r)} 0 1 0 ${n1(2 * r)} 0a${n1(r)} ${n1(r)} 0 1 0 ${n1(-2 * r)} 0Z`;
}

export function splatPath(seed: number, options: SplatOptions = {}): string {
  const rand = random(seed);
  const C = 100;
  const R = options.core ?? 34;
  const reach = options.reach ?? 1;
  const dir = ((options.direction ?? rand() * 360) * Math.PI) / 180;
  /* Koliko je dalje od jezgra smije ići, da sve ostane u okviru. */
  const room = (96 - R) / R;
  const bias = (t: number) => (1 + Math.cos(between(t, dir))) / 2;

  const waves = Array.from({ length: 6 }, (_, i) => ({ k: i + 2, a: (0.025 + rand() * 0.04) / (1 + i * 0.5), p: rand() * TAU }));
  const ripples = Array.from({ length: 4 }, () => ({ k: 14 + Math.floor(rand() * 24), a: 0.006 + rand() * 0.01, p: rand() * TAU }));

  const spikeCount = options.spikes ?? 14 + Math.floor(rand() * 8);
  const spikes = Array.from({ length: spikeCount }, () => {
    const t = rand() * TAU;
    const len = Math.min(room * 0.85, (0.12 + rand() * rand() * 1.1) * (0.45 + 1.1 * bias(t)) * reach);
    return { t, len, w: 0.022 + rand() * 0.045 };
  });

  const N = 480;
  let d = "";
  for (let i = 0; i < N; i++) {
    const th = (i / N) * TAU;
    let r = 1 + 0.07 * Math.cos(between(th, dir));
    for (const w of waves) r += w.a * Math.sin(w.k * th + w.p);
    for (const w of ripples) r += w.a * Math.sin(w.k * th + w.p);
    let spike = 0;
    for (const s of spikes) {
      const x = between(th, s.t) / s.w;
      spike = Math.max(spike, s.len * Math.exp(-x * x));
    }
    r += spike;
    d += `${i ? "L" : "M"}${n1(C + R * r * Math.cos(th))} ${n1(C + R * r * Math.sin(th))}`;
  }
  d += "Z";

  /* Kap na kraju dužih krakova, malo odvojena. */
  for (const s of spikes) {
    if (s.len < 0.55 || rand() < 0.35) continue;
    const dist = R * (1 + s.len) + 2 + rand() * 5;
    if (dist > 92) continue;
    const r = 1 + rand() * 2.2;
    d += circle(C + dist * Math.cos(s.t), C + dist * Math.sin(s.t), r);
  }

  /* Kapljice okolo, gušće u smjeru udarca. */
  const dropletCount = options.droplets ?? 14 + Math.floor(rand() * 14);
  for (let i = 0; i < dropletCount; i++) {
    const t = dir + between(rand() * TAU, dir) * (0.35 + 0.65 * rand());
    const dist = R * (1.25 + rand() * (room * 0.9));
    const r = Math.max(0.6, (1 - (dist - R) / (96 - R)) * (0.8 + rand() * 3.2));
    if (dist + r > 97) continue;
    d += circle(C + dist * Math.cos(t), C + dist * Math.sin(t), r);
  }
  return d;
}

/** Ista fleka kao slika za CSS masku (crna = vidljivo). */
export function splatMask(seed: number, options?: SplatOptions): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path d="${splatPath(seed, options)}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
