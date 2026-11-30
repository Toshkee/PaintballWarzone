import { freePlay, offers } from "@/content/home";
import { BookLink } from "./book-link";
import { Splat } from "./paint/splat";

/* Svaka ponuda ima svoju boju; glavna cijena je napisana na fleki te boje. */
const paint: Record<string, { color: string; seed: number }> = {
  ekipa: { color: "var(--color-blaze)", seed: 1471 },
  rodjendani: { color: "var(--color-paint-lime)", seed: 2603 },
  "team-building": { color: "var(--color-paint-pink)", seed: 3389 },
};

/**
 * Ponuda i cijene na jednom mjestu: tri kartice, svaka sa fotografijom,
 * cijenom i podacima koji se pitaju prije rezervacije. Ispod je akcija
 * "igraj besplatno", jer je i ona argument o cijeni.
 */
export function Offers() {
  return (
    <section id="cijene" aria-labelledby="cijene-title" className="bg-concrete-2 px-5 py-24 md:px-10 md:py-36 lg:px-14">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="cijene-title" data-rise className="display text-h2">
          Povod
          <br />
          nije potreban.
        </h2>
        <p className="max-w-sm text-ink/75">Cijene su po igraču i oprema je uključena. Za veće grupe popust po dogovoru.</p>
      </div>

      <div className="mt-12 grid gap-20 md:mt-20 lg:grid-cols-3 lg:gap-10">
        {offers.map((offer) => {
          const [lead, ...rest] = offer.prices;
          const mark = paint[offer.id];
          return (
            <article key={offer.id} id={offer.id} className="grid content-start gap-7 md:grid-cols-2 md:gap-10 lg:grid-cols-1 lg:gap-7">
              <div data-unveil className="aspect-[4/3] overflow-hidden bg-concrete">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={offer.image.src}
                  alt={offer.image.alt}
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover"
                />
              </div>
              <div>
                <h3 className="display text-h3">{offer.title}</h3>
                <p className="mt-4 text-ink/80">{offer.text}</p>

                <div className="mt-10 flex items-center gap-7">
                  {/* Pogodak pod uglom, pa je fleka izdužena. */}
                  <p className="relative isolate shrink-0 px-4 py-2.5">
                    <Splat
                      seed={mark.seed}
                      color={mark.color}
                      core={64}
                      reach={0.35}
                      droplets={8}
                      direction={10}
                      stretch
                      className="absolute top-1/2 left-1/2 -z-10 h-[185%] w-[150%] max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-3"
                    />
                    <span className="display block text-price">{lead.price}</span>
                  </p>
                  <p className="text-sm text-ink/70">
                    <span className="block font-medium text-ink">{lead.name}</span>
                    {lead.detail}
                  </p>
                </div>

                {rest.length > 0 && (
                  <dl className="mt-8 border-t border-ink/20">
                    {rest.map((item) => (
                      <div key={item.name} className="flex items-baseline gap-4 border-b border-ink/20 py-3">
                        <dt className="flex-1">
                          <span className="block font-medium">{item.name}</span>
                          <span className="text-sm text-ink/65">{item.detail}</span>
                        </dt>
                        <dd className="font-mono text-lg whitespace-nowrap">{item.price}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                <dl className={`grid grid-cols-3 gap-4 ${rest.length ? "mt-6" : "mt-8 border-t border-ink/20 pt-5"}`}>
                  {offer.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="text-sm text-ink/60">{fact.label}</dt>
                      <dd className="mt-1 font-mono text-sm">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          );
        })}
      </div>

      {/* Igraj besplatno: njihova stalna akcija sa Instagram highlighta. */}
      <div
        data-reveal
        className="mt-24 flex flex-col justify-between gap-8 border-y border-ink/20 py-10 md:mt-32 md:flex-row md:items-end md:py-16"
      >
        <div>
          <p className="display text-h2">{freePlay.title}</p>
          <p className="mt-4 max-w-lg text-lead text-ink/80">{freePlay.text}</p>
        </div>
        <BookLink
          data-magnet="0.2"
          className="shrink-0 self-start bg-ink px-6 py-3.5 font-semibold text-concrete transition-colors hover:bg-blaze hover:text-ink md:self-auto"
        >
          Organizuj ekipu
        </BookLink>
      </div>
    </section>
  );
}
