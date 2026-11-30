import { faq } from "@/content/home";

/**
 * Pitanja prije prve igre, sa fotografijom opreme. Obični <details>: radi bez
 * skripte, a zajedničko `name` drži otvoreno samo jedno pitanje, da se strana
 * ne razvuče. MotionStage osvježi mjerenja skrola kad se pitanje otvori.
 */
export function Faq() {
  return (
    <section id="pitanja" aria-labelledby="pitanja-title" className="px-5 py-24 md:px-10 md:py-36 lg:px-14">
      <div className="grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <h2 id="pitanja-title" data-rise className="display text-h2">
            Prije
            <br />
            prve igre.
          </h2>
          <div data-unveil className="mt-12 hidden aspect-[5/4] overflow-hidden bg-concrete-2 md:block">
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
          </div>
        </div>

        <div data-reveal className="border-t border-ink/25 md:col-span-7 md:self-start">
          {faq.map((item, i) => (
            <details key={item.q} name="pitanja" open={i === 0} className="group border-b border-ink/25">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lead font-medium [&::-webkit-details-marker]:hidden">
                {item.q}
                <svg viewBox="0 0 16 16" className="size-4 shrink-0 text-ink/60 transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
                  <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </summary>
              <p className="max-w-xl pb-6 text-ink/75">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
