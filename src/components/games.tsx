import { games } from "@/content/home";
import { PaintReveal } from "./paint/paint-reveal";

/**
 * Dvije igre jedna pored druge: fotografija, jedna rečenica i podaci.
 * Paintball ostavlja trag, pa se njegova fotografija otvara kroz pogodak;
 * airsoft ne ostavlja ništa, pa je njegova samo tu.
 */
export function Games() {
  return (
    <section id="razlika" aria-labelledby="razlika-title" className="px-5 pt-28 pb-24 md:px-10 md:pt-44 md:pb-36 lg:px-14">
      <h2 id="razlika-title" data-rise className="display text-h2">
        Dvije igre,
        <br />
        jedan teren.
      </h2>
      <div className="mt-12 grid gap-16 md:mt-20 md:grid-cols-2 md:gap-8 lg:gap-14">
        {games.map((game, i) => {
          const image = (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={game.image.src}
              alt={game.image.alt}
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
            />
          );
          return (
            <article key={game.sport} className={i === 1 ? "md:mt-40" : undefined}>
              {game.sport === "paintball" ? (
                <PaintReveal seed={77} at={[0.42, 0.45]} direction={330} className="aspect-[4/3] overflow-hidden bg-concrete-2">
                  {image}
                </PaintReveal>
              ) : (
                <div className="aspect-[4/3] overflow-hidden bg-concrete-2">{image}</div>
              )}
              <h3 className="display mt-7 text-h3">{game.title}</h3>
              <p className="mt-3 max-w-md text-lead text-ink/80">{game.line}</p>
              <dl data-reveal className="mt-8 border-t border-ink/20">
                {game.specs.map((spec) => (
                  <div key={spec.label} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-ink/20 py-3 text-sm">
                    <dt className="text-ink/60">{spec.label}</dt>
                    <dd className="font-mono">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          );
        })}
      </div>
    </section>
  );
}
