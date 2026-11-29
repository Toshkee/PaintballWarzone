"use client";

import { useEffect, useRef } from "react";
import { comparison } from "@/content/home";
import { ScrollTrigger, gsap, reducedMotion } from "./motion/gsap";
import { Quiz } from "./quiz";

/**
 * Paintball protiv airsofta: u svakom redu paintball ulijeće slijeva, airsoft zdesna.
 */
export function Comparison() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = root.current;
    if (!node || reducedMotion()) return;
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(node);
      q("[data-row]").forEach((row) => {
        const [left, right] = row.querySelectorAll("[data-left], [data-right]");
        gsap.set(left, { x: -60, opacity: 0 });
        gsap.set(right, { x: 60, opacity: 0 });
        ScrollTrigger.create({
          trigger: row,
          start: "top 88%",
          once: true,
          onEnter: () => gsap.to([left, right], { x: 0, opacity: 1, duration: 0.9, ease: "expo.out", clearProps: "transform,opacity" }),
        });
      });
    }, node);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="razlika" aria-labelledby="razlika-title" className="relative overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-5 py-24 md:py-32">
        <div className="grid gap-14 lg:grid-cols-[1fr_22rem] lg:gap-20">
          <div>
            <h2 id="razlika-title" data-rise className="font-display text-5xl font-extrabold uppercase md:text-7xl">
              Paintball <span className="text-bone-dim">ili</span> airsoft?
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-bone/80">
              Isti teren, ista adrenalinska ekipa, dvije različite igre. Ukratko: paintball je boja i haos, airsoft je
              taktika i realizam.
            </p>

            <table className="mt-12 w-full border-collapse text-left">
              <caption className="sr-only">Poređenje paintballa i airsofta</caption>
              <thead>
                <tr className="font-display text-xl font-extrabold tracking-wider uppercase md:text-2xl">
                  <td className="w-1/4 pb-4" />
                  <th scope="col" className="pb-4 text-paint-lime">Paintball</th>
                  <th scope="col" className="pb-4 text-sand">Airsoft</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.label} data-row className="border-t border-bone/15 align-top">
                    <th
                      scope="row"
                      className="py-4 pr-4 font-display text-sm font-semibold tracking-wider text-bone-dim uppercase"
                    >
                      {row.label}
                    </th>
                    <td data-left className="py-4 pr-4 md:text-lg">{row.paintball}</td>
                    <td data-right className="py-4 md:text-lg">{row.airsoft}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Quiz />
        </div>
      </div>
    </section>
  );
}
