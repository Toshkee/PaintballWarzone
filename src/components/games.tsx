import { games } from "@/content/home";

/**
 * Dvije igre jedna pored druge: fotografija, jedna rečenica i podaci.
 * Fotografije se otvaraju odozdo kad stignu (data-unveil u MotionStage).
 */
export function Games() {
  return (
    <section id="razlika" aria-labelledby="razlika-title" className="px-5 py-20 md:px-10 md:py-32 lg:px-14">
      <h2 id="razlika-title" data-rise className="display text-h2">
        Dvije igre,
        <br />
        jedan teren
      </h2>
      <div className="mt-10 grid gap-14 md:mt-16 md:grid-cols-2 md:gap-6 lg:gap-10">
        {games.map((game, i) => (
          <article key={game.sport} className={i === 1 ? "md:mt-24" : undefined}>
            <div data-unveil className="relative aspect-[4/3] overflow-hidden bg-ink-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={game.image.src}
                alt={game.image.alt}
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
            <h3 className="display mt-6 text-h3">{game.title}</h3>
            <p className="mt-4 max-w-md text-lead text-bone/85">{game.line}</p>
            <dl data-reveal className="mt-8 border-t border-line">
              {game.specs.map((spec) => (
                <div key={spec.label} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-line py-3 text-sm">
                  <dt className="text-bone-dim">{spec.label}</dt>
                  <dd className="font-mono text-bone">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
