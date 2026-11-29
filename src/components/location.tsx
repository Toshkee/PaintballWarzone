import { site } from "@/content/site";

/**
 * Teren i kontakt: široka fotografija terena koja se pomjera sporije od
 * strane (data-speed), preko nje naziv lokacije, ispod kontakt.
 */
export function Location() {
  return (
    <section id="lokacija" aria-labelledby="lokacija-title">
      <div className="relative h-[60svh] min-h-[22rem] md:h-[80svh] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          data-speed="-0.6"
          src="/media/teren-siroko.jpg"
          alt="Teren odozgo: betonski skelet kasarne i ekipe na krovu"
          width={1280}
          height={720}
          loading="lazy"
          decoding="async"
          className="absolute inset-x-0 -top-[12%] h-[124%] w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <div className="film-grain" />
        </div>
        <div aria-hidden="true" className="vignette" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/50" />
        <div className="absolute inset-x-0 bottom-0 px-5 pb-12 md:px-10 lg:px-14">
          <h2 id="lokacija-title" data-rise className="display text-h2">
            Stara kasarna
            <br />
            kod Milenijuma
          </h2>
        </div>
      </div>

      <div id="kontakt" className="grid gap-12 px-5 py-16 md:grid-cols-12 md:gap-10 md:px-10 md:py-24 lg:px-14">
        <div className="md:col-span-5">
          <p className="max-w-md text-lead text-bone/85">
            Napuštena kasarna u Podgorici: zidovi sa grafitima, ruševine i krov sa betonskim gredama. Teren koji ne
            treba scenografiju.
          </p>
          {/* TODO: potvrditi da li airsoft zaista dolazi u Kotor, Bar i Nikšić (piše u njihovom bio-u). */}
          <p className="mt-4 max-w-md text-bone-dim">Airsoft igre organizujemo i u Kotoru, Baru i Nikšiću.</p>
          {site.location.mapsUrl ? (
            <a href={site.location.mapsUrl} className="mt-8 inline-block border-b border-bone/40 pb-1 hover:border-bone">
              Otvori u Google Maps
            </a>
          ) : (
            <p className="mt-8 font-mono text-sm text-blaze">TODO: pin lokacije od vlasnika</p>
          )}
        </div>
        <div data-reveal className="md:col-span-6 md:col-start-7">
          <p className="text-bone-dim">Javi broj igrača i dan, odgovaramo brzo.</p>
          <a
            href={site.phone.tel}
            data-scramble
            className="mt-3 block font-mono text-phone tracking-tight hover:text-blaze"
          >
            {site.phone.display}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              data-magnet="0.2"
              href={site.phone.viber}
              className="bg-blaze px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-bone"
            >
              Viber
            </a>
            <a
              href={site.phone.whatsapp}
              className="border border-bone/40 px-6 py-3.5 transition-colors hover:border-bone hover:bg-bone hover:text-ink"
            >
              WhatsApp
            </a>
            <a
              href={site.instagram.paintball}
              className="border border-bone/40 px-6 py-3.5 transition-colors hover:border-bone hover:bg-bone hover:text-ink"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
