import { site } from "@/content/site";

export function Location() {
  return (
    <section id="lokacija" aria-labelledby="lokacija-title" className="grain relative bg-olive-900">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-2 md:py-32">
        <div>
          <h2 id="lokacija-title" data-rise className="font-display text-5xl font-extrabold uppercase md:text-7xl">
            {site.location.label}
          </h2>
          <p className="mt-5 max-w-md text-lg text-bone/85">
            Napuštena kasarna u Podgorici: zidovi sa grafitima, ruševine, trava do koljena. Teren
            koji ne treba scenografiju.
          </p>
          {/* TODO: potvrditi da li airsoft zaista dolazi u Kotor, Bar i Nikšić (piše u njihovom bio-u). */}
          <p className="mt-4 max-w-md text-bone-dim">Airsoft igre organizujemo i u Kotoru, Baru i Nikšiću.</p>
          {site.location.mapsUrl ? (
            <a
              href={site.location.mapsUrl}
              className="mt-7 inline-block border-2 border-paint-lime px-5 py-3 font-display font-bold tracking-wider text-paint-lime uppercase hover:bg-paint-lime hover:text-night"
            >
              Otvori u Google Maps
            </a>
          ) : (
            <p className="mt-7 font-display text-sm font-semibold tracking-wider text-paint-orange uppercase">
              TODO: pin lokacije od vlasnika
            </p>
          )}
        </div>

        <div id="kontakt" data-reveal className="self-end border-2 border-bone/25 bg-night p-6 md:p-10">
          <h3 className="font-display text-3xl font-extrabold uppercase">Zakaži termin</h3>
          <p className="mt-2 text-bone/80">Javi broj igrača i dan. Odgovaramo brzo.</p>
          <a
            href={site.phone.tel}
            data-scramble
            className="mt-6 block font-display text-5xl font-extrabold tracking-wide text-paint-lime md:text-6xl"
          >
            {site.phone.display}
          </a>
          <div className="mt-6 grid grid-cols-3 gap-px bg-bone/20 font-display font-bold tracking-wider uppercase">
            <a href={site.phone.viber} className="bg-night py-3 text-center hover:bg-olive-900">Viber</a>
            <a href={site.phone.whatsapp} className="bg-night py-3 text-center hover:bg-olive-900">WhatsApp</a>
            <a href={site.instagram.paintball} className="bg-night py-3 text-center hover:bg-olive-900">DM</a>
          </div>
        </div>
      </div>
    </section>
  );
}
