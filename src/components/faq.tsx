import { faq } from "@/content/home";

/**
 * Pitanja prije prve igre, sa fotografijom opreme. Obični <details>: radi bez
 * skripte, a zajedničko `name` drži otvoreno samo jedno pitanje, da se strana
 * ne razvuče. MotionStage osvježi mjerenja skrola kad se pitanje otvori.
 */
export function Faq() {
  return (
    <section id="pitanja" aria-labelledby="pitanja-title" className="px-5 py-20 md:px-10 md:py-32 lg:px-14">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 id="pitanja-title" data-rise className="display text-h2">
            Prije
            <br />
            prve igre
          </h2>
          <div data-unveil className="relative mt-10 hidden aspect-[5/4] overflow-hidden bg-ink-3 md:block">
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
        </div>

        <div data-reveal className="border-t border-line md:col-span-7 md:self-start">
          {faq.map((item, i) => (
            <details key={item.q} name="pitanja" open={i === 0} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lead font-medium transition-colors hover:text-bone [&::-webkit-details-marker]:hidden">
                {item.q}
                <svg viewBox="0 0 16 16" className="size-4 shrink-0 text-bone-dim transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
                  <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </summary>
              <p className="max-w-xl pb-6 text-bone/80">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
