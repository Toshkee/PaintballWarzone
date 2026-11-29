import { prices } from "@/content/home";

const titles = { paintball: "Paintball", airsoft: "Airsoft" } as const;

export function Prices() {
  return (
    <section id="cijene" aria-labelledby="cijene-title" className="border-t border-line bg-ink-2 px-5 py-20 md:px-10 md:py-32 lg:px-14">
      <div className="grid gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <h2 id="cijene-title" data-rise className="display text-h2">
            Cijene
          </h2>
          <p className="mt-6 max-w-xs text-bone/75">Grupni popusti i rođendanski paketi po dogovoru.</p>
        </div>
        <div className="grid gap-14 md:col-span-8 md:grid-cols-2 md:gap-10">
          {prices.map((group) => (
            <div key={group.sport} data-reveal>
              <h3 className="display text-h3">{titles[group.sport]}</h3>
              <dl className="mt-6 border-t border-line">
                {group.items.map((item) => (
                  <div key={item.name} className="flex items-baseline gap-4 border-b border-line py-4">
                    <dt className="flex-1">
                      <span className="block font-medium">{item.name}</span>
                      <span className="text-sm text-bone-dim">{item.detail}</span>
                    </dt>
                    <dd className="font-mono text-lg">{item.price}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
