import { splatPath, type SplatOptions } from "./splat-shape";

type Props = SplatOptions & {
  seed: number;
  /** CSS boja, npr. var(--color-paint-lime). */
  color: string;
  className?: string;
  /** Mokri sjaj: blago svjetlo po ivici, da fleka liči na boju a ne na naljepnicu. */
  gloss?: boolean;
  /** Fleka se razvuče na oblik okvira (pogodak pod uglom), umjesto da ostane okrugla. */
  stretch?: boolean;
};

/** Fleka boje kao ukras. Uvijek aria-hidden. */
export function Splat({ seed, color, className, gloss = true, stretch = false, ...options }: Props) {
  const filter = `splat-gloss-${seed}`;
  return (
    <svg
      viewBox="0 0 200 200"
      preserveAspectRatio={stretch ? "none" : undefined}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {gloss && (
        <defs>
          <filter id={filter} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="blur" />
            <feSpecularLighting
              in="blur"
              surfaceScale="2.2"
              specularConstant="0.75"
              specularExponent="24"
              lightingColor="#ffffff"
              result="light"
            >
              <fePointLight x="50" y="10" z="110" />
            </feSpecularLighting>
            <feComposite in="light" in2="SourceAlpha" operator="in" result="shine" />
            <feComposite in="SourceGraphic" in2="shine" operator="arithmetic" k1="0" k2="1" k3="0.5" k4="0" />
          </filter>
        </defs>
      )}
      <path d={splatPath(seed, options)} fill={color} filter={gloss ? `url(#${filter})` : undefined} />
    </svg>
  );
}
