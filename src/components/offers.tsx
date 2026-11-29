"use client";

import { useEffect, useRef } from "react";
import { freePlay, gear, offers } from "@/content/home";
import { site } from "@/content/site";
import { ScrollTrigger, gsap, reducedMotion } from "./motion/gsap";
import { Splat } from "./splat";

const cardStyles = [
  { card: "bg-paint-orange text-night", splat: "text-paint-pink", seed: 5 },
  { card: "tactical-grid bg-olive-700 text-bone", splat: "text-paint-lime", seed: 9 },
  { card: "bg-sand text-night", splat: "text-olive-900", seed: 14 },
];

/**
 * Ponuda kao naslagane kartice: svaka se zalijepi ispod zaglavlja, sljedeća
 * klizi preko nje, a prethodna se malo povuče unazad. Zatim "Igraj besplatno"
 * sa flekama koje prsnu kad traka stigne, i oprema koja se čekira stavku po stavku.
 */
export function Offers() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = root.current;
    if (!node || reducedMotion()) return;
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(node);
      const cards = q("[data-card]");
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        // Zatamnjenje preko sloja, ne filterom koji bi iscrtavao cijelu karticu svaki frejm.
        const scrollTrigger = { trigger: next, start: "top bottom", end: "top 25%", scrub: true };
        gsap.to(card, { scale: 0.92, ease: "none", scrollTrigger });
        gsap.to(card.querySelector("[data-shade]"), { opacity: 0.45, ease: "none", scrollTrigger: { ...scrollTrigger } });
      });

      const banner = q("[data-free]")[0];
      gsap.set(q("[data-burst]"), { scale: 0, rotate: -40 });
      gsap.set(q("[data-free-word]"), { yPercent: 120 });
      ScrollTrigger.create({
        trigger: banner,
        start: "top 75%",
        once: true,
        onEnter: () => {
          gsap.to(q("[data-burst]"), { scale: 1, rotate: 0, duration: 0.5, stagger: 0.09, ease: "back.out(2.4)" });
          gsap.to(q("[data-free-word]"), { yPercent: 0, duration: 0.9, stagger: 0.08, ease: "expo.out", delay: 0.15 });
        },
      });

      const checks = q("[data-check]");
      gsap.set(checks, { strokeDashoffset: 24 });
      gsap.set(q("[data-gear]"), { opacity: 0.35 });
      ScrollTrigger.create({
        trigger: q("[data-loadout]")[0],
        start: "top 75%",
        once: true,
        onEnter: () => {
          const tl = gsap.timeline();
          q("[data-gear]").forEach((item, i) => {
            tl.to(item, { opacity: 1, duration: 0.2 }, i * 0.16).to(checks[i], { strokeDashoffset: 0, duration: 0.3, ease: "power2.out" }, i * 0.16);
          });
        },
      });
    }, node);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="ponuda" aria-labelledby="ponuda-title" className="mx-auto max-w-7xl px-5 py-24 md:py-32">
      <h2 id="ponuda-title" data-rise className="font-display text-5xl font-extrabold uppercase md:text-7xl">
        Povod nije potreban
      </h2>

      <div className="mt-14">
        {offers.map((offer, i) => (
          <article
            key={offer.id}
            id={offer.id}
            data-card
            className={`sticky mb-8 flex min-h-[70svh] origin-top flex-col justify-end overflow-hidden p-8 md:min-h-[32rem] md:p-14 ${cardStyles[i].card}`}
            style={{ top: `calc(6.5rem + ${i * 1.5}rem)` }}
          >
            <span data-shade aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 bg-night opacity-0" />
            <Splat seed={cardStyles[i].seed} className={`absolute -right-16 -bottom-20 w-80 opacity-80 md:w-[28rem] ${cardStyles[i].splat}`} />
            <div className="relative max-w-2xl">
              <h3 className="font-display text-6xl leading-[0.9] font-extrabold uppercase md:text-8xl">{offer.title}</h3>
              <p className="mt-5 text-lg font-medium md:text-xl">{offer.text}</p>
              <dl className="mt-8 grid max-w-xl grid-cols-3 gap-6 border-t border-current/25 pt-5">
                {offer.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-display text-sm font-bold uppercase opacity-60">{fact.label}</dt>
                    <dd className="mt-1 font-semibold">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </div>

      {/* Igraj besplatno: njihova stalna akcija sa Instagram highlighta. */}
      <div data-free className="relative mt-24 overflow-hidden bg-paint-lime px-6 py-14 text-night md:px-14 md:py-20">
        <Splat data-burst seed={21} className="absolute -right-10 -bottom-16 w-72 text-paint-orange" />
        <Splat data-burst seed={33} className="absolute top-6 right-[30%] w-24 text-paint-pink" />
        <Splat data-burst seed={8} className="absolute -top-10 right-10 w-40 text-paint-blue" />
        <div className="relative max-w-2xl">
          <h3 className="font-display text-6xl leading-[0.85] font-extrabold uppercase md:text-9xl">
            {freePlay.title.split(" ").map((word) => (
              <span key={word} className="block overflow-hidden">
                <span data-free-word className="block">
                  {word}
                </span>
              </span>
            ))}
          </h3>
          <p className="mt-5 text-lg font-semibold md:text-xl">{freePlay.text}</p>
          <a
            data-magnet
            href={site.phone.viber}
            className="mt-7 inline-block bg-night px-6 py-4 font-display font-bold tracking-wider text-paint-lime uppercase hover:bg-olive-900"
          >
            Organizuj ekipu
          </a>
        </div>
      </div>

      <div data-loadout className="mt-24 grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
        <div>
          <h3 data-rise className="font-display text-4xl font-extrabold uppercase md:text-5xl">
            Oprema je uključena
          </h3>
          <p className="mt-3 text-bone/80">
            Dođeš u patikama i staroj trenerci. Kuglice su netoksične i biorazgradive. Maska se ne skida dok si na
            terenu, to je jedino pravilo bez izuzetka.
          </p>
        </div>
        <div>
          <ul className="grid gap-px bg-bone/15 sm:grid-cols-2">
            {gear.map((item) => (
              <li key={item} data-gear className="flex items-center gap-4 bg-night px-5 py-5">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7 shrink-0 border-2 border-paint-lime p-0.5">
                  <path
                    data-check
                    d="M4 12.5l5 5L20 6.5"
                    fill="none"
                    stroke="var(--color-paint-lime)"
                    strokeWidth="3"
                    strokeDasharray="24"
                  />
                </svg>
                <span className="font-display text-xl font-semibold tracking-wide uppercase">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
