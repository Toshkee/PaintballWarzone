import { freePlay, gear, offers } from "@/content/home";
import { site } from "@/content/site";

/**
 * Ponuda: tri reda, fotografija i tekst naizmjenično. Zatim akcija "igraj
 * besplatno" kao tiha traka, i oprema uz fotografiju opreme na betonu.
 */
export function Offers() {
  return (
    <section id="ponuda" aria-labelledby="ponuda-title" className="px-5 py-20 md:px-10 md:py-32 lg:px-14">
      <h2 id="ponuda-title" data-rise className="display text-h2">
        Povod
        <br />
        nije potreban
      </h2>

      <div className="mt-10 space-y-16 md:mt-16 md:space-y-28">
        {offers.map((offer, i) => (
          <article key={offer.id} id={offer.id} className="grid items-center gap-8 md:grid-cols-12 md:gap-10">
            <div
              data-unveil
              className={`relative aspect-[16/10] overflow-hidden bg-ink-3 md:col-span-7 ${i % 2 ? "md:col-start-6" : ""}`}
            >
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
            <div data-reveal className={`md:col-span-5 ${i % 2 ? "md:col-start-1 md:row-start-1" : ""}`}>
              <h3 className="display text-h3">{offer.title}</h3>
              <p className="mt-5 max-w-md text-lead text-bone/85">{offer.text}</p>
              <dl className="mt-6 max-w-md border-t border-line sm:grid sm:grid-cols-3 sm:gap-4 sm:pt-5">
                {offer.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex justify-between gap-4 border-b border-line py-3 sm:block sm:border-0 sm:py-0"
                  >
                    <dt className="text-sm text-bone-dim">{fact.label}</dt>
                    <dd className="text-right font-mono text-sm sm:mt-1 sm:text-left">{fact.value}</dd>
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
        className="mt-20 flex flex-col justify-between gap-8 border-y border-line py-10 md:mt-32 md:flex-row md:items-end md:py-16"
      >
        <div>
          <p className="display text-h2">{freePlay.title}</p>
          <p className="mt-4 max-w-lg text-lead text-bone/85">{freePlay.text}</p>
        </div>
        <a
          data-magnet="0.2"
          href={site.phone.viber}
          className="shrink-0 self-start border border-bone/40 px-6 py-3.5 font-medium transition-colors hover:border-bone hover:bg-bone hover:text-ink md:self-auto"
        >
          Organizuj ekipu
        </a>
      </div>

      <div className="mt-20 grid gap-10 md:mt-32 md:grid-cols-12 md:gap-10">
        <div data-unveil className="relative aspect-[3/4] overflow-hidden bg-ink-3 md:col-span-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/oprema.jpg"
            alt="Maske, panciri i kombinezoni poredani na betonu prije igre"
            width={720}
            height={1280}
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
            <div className="film-grain" />
          </div>
        </div>
        <div className="md:col-span-6 md:col-start-7 md:self-end">
          <h3 data-rise className="display text-h2">
            Oprema je
            <br />
            uključena
          </h3>
          <p className="mt-6 max-w-md text-lead text-bone/85">
            Dođeš u patikama i staroj trenerci. Kuglice su netoksične i biorazgradive. Maska se ne skida dok si na
            terenu: to je jedino pravilo bez izuzetka.
          </p>
          <ul data-reveal className="mt-10 border-t border-line">
            {gear.map((item) => (
              <li key={item} className="border-b border-line py-3.5 font-mono text-sm">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
