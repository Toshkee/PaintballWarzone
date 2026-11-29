import { prices } from "@/content/home";

const accent = { paintball: "text-paint-lime", airsoft: "text-sand" } as const;

export function Prices() {
  return (
    <section id="cijene" aria-labelledby="cijene-title" className="border-y border-bone/10 bg-olive-950">
      <div className="mx-auto max-w-7xl px-5 py-24 md:py-32">
        <h2 id="cijene-title" data-rise className="font-display text-5xl font-extrabold uppercase md:text-7xl">
          Cijene
        </h2>
        <div className="mt-12 grid gap-14 md:grid-cols-2">
          {prices.map((group) => (
            <div key={group.sport} data-reveal>
              <h3 className={`font-display text-2xl font-extrabold tracking-wider uppercase ${accent[group.sport]}`}>
                {group.sport}
              </h3>
              <dl className="mt-4">
                {group.items.map((item) => (
                  <div key={item.name} className="flex items-baseline gap-4 border-b border-bone/15 py-4">
                    <dt className="flex-1">
                      <span className="block text-lg font-semibold">{item.name}</span>
                      <span className="text-sm text-bone-dim">{item.detail}</span>
                    </dt>
                    <dd className="font-display text-3xl font-extrabold">{item.price}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <p className="mt-10 text-bone-dim">Grupni popusti i rođendanski paketi po dogovoru.</p>
      </div>
    </section>
  );
}
