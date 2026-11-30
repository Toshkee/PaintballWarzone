import { freePlay, offers } from "@/content/home";
import { BookLink } from "./book-link";

/**
 * Ponuda i cijene na jednom mjestu: tri kartice, svaka sa fotografijom,
 * cijenom i podacima koji se pitaju prije rezervacije. Ispod je akcija
 * "igraj besplatno", jer je i ona argument o cijeni.
 */
export function Offers() {
  return (
    <section id="cijene" aria-labelledby="cijene-title" className="px-5 py-20 md:px-10 md:py-32 lg:px-14">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="cijene-title" data-rise className="display text-h2">
          Povod
          <br />
          nije potreban
        </h2>
        <p className="max-w-sm text-bone/80">Cijene su po igraču i oprema je uključena. Za veće grupe popust po dogovoru.</p>
      </div>

      <div className="mt-10 grid gap-16 md:mt-16 lg:grid-cols-3 lg:gap-8">
        {offers.map((offer) => (
          <article key={offer.id} id={offer.id} className="grid content-start gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-1 lg:gap-6">
            <div data-unveil className="relative aspect-[4/3] overflow-hidden bg-ink-3">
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
              <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
                <div className="film-grain" />
              </div>
            </div>
            <div data-reveal>
              <h3 className="display text-h3">{offer.title}</h3>
              <p className="mt-4 text-bone/85">{offer.text}</p>
              <dl className="mt-6 border-t border-line">
                {offer.prices.map((item) => (
                  <div key={item.name} className="flex items-baseline gap-4 border-b border-line py-3.5">
                    <dt className="flex-1">
                      <span className="block font-medium">{item.name}</span>
                      <span className="text-sm text-bone-dim">{item.detail}</span>
                    </dt>
                    <dd className="font-mono text-lg whitespace-nowrap">{item.price}</dd>
                  </div>
                ))}
              </dl>
              <dl className="mt-5 grid grid-cols-3 gap-4">
                {offer.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-sm text-bone-dim">{fact.label}</dt>
                    <dd className="mt-1 font-mono text-sm">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </div>

      {/* Igraj besplatno: njihova stalna akcija sa Instagram highlighta. */}
      <div
        data-reveal
        className="mt-20 flex flex-col justify-between gap-8 border-y border-line py-10 md:mt-28 md:flex-row md:items-end md:py-16"
      >
        <div>
          <p className="display text-h2">{freePlay.title}</p>
          <p className="mt-4 max-w-lg text-lead text-bone/85">{freePlay.text}</p>
        </div>
        <BookLink
          data-magnet="0.2"
          className="shrink-0 self-start border border-bone/40 px-6 py-3.5 font-medium transition-colors hover:border-bone hover:bg-bone hover:text-ink md:self-auto"
        >
          Organizuj ekipu
        </BookLink>
      </div>
    </section>
  );
}
