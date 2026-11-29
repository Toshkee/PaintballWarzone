"use client";

import { useEffect, useRef } from "react";
import { INTRO_REVEAL, gsap } from "./motion/gsap";
import { Splat } from "./splat";

/**
 * Uvod: nišan se zaključa na znak, puca, fleka boje preplavi ekran, pa se
 * diže kao zavjesa dok znak leti na svoje mjesto u zaglavlju. Oko tri
 * sekunde. Bilo koji klik ili taster ga završava odmah.
 */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const node = root.current;
    if (!html.dataset.intro || !node) {
      window.dispatchEvent(new Event(INTRO_REVEAL));
      return;
    }
    html.dataset.intro = "run";
    /* Uvod uvijek kreće sa vrha strane, ne tamo gdje je pregledač zapamtio. */
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      window.dispatchEvent(new Event(INTRO_REVEAL));
    };
    const finish = () => {
      reveal();
      try {
        sessionStorage.setItem("wz-intro", "1");
      } catch {
        /* privatni režim: uvod će se pustiti opet */
      }
      delete html.dataset.intro;
    };

    let tl: gsap.core.Timeline | undefined;
    const ctx = gsap.context((self) => {
      const q = gsap.utils.selector(node);
      const badge = q("[data-badge]")[0] as HTMLElement;

      gsap.set(q("[data-ring]"), { scale: 1.8, rotate: -90, opacity: 0, transformOrigin: "50% 50%" });
      gsap.set(q("[data-corner]"), { opacity: 0 });
      gsap.set(badge, { scale: 0.6, opacity: 0 });
      gsap.set(q("[data-flood]"), { scale: 0, rotate: -20, transformOrigin: "50% 50%" });

      tl = gsap.timeline({ onComplete: finish });
      tl.to(badge, { scale: 1, opacity: 1, duration: 0.7, ease: "expo.out" }, 0.1)
        .to(q("[data-ring]"), { scale: 1, rotate: 0, opacity: 1, duration: 0.9, ease: "expo.out" }, 0.15)
        .fromTo(
          q("[data-corner]"),
          { opacity: 0, x: (i) => [-60, 60, -60, 60][i], y: (i) => [-60, -60, 60, 60][i] },
          { opacity: 1, x: 0, y: 0, duration: 0.8, ease: "expo.out" },
          0.25,
        )
        /* Zaključavanje: nišan se stegne, kratko zadrhti. */
        .to(q("[data-ring]"), { scale: 0.82, duration: 0.35, ease: "power3.inOut" }, 1.0)
        .to(q("[data-aim]"), { x: 3, duration: 0.05, repeat: 5, yoyo: true, ease: "none" }, 1.05)
        /* Hitac. */
        .set(q("[data-flash]"), { opacity: 1 }, 1.4)
        .to(q("[data-flash]"), { opacity: 0, duration: 0.25 }, 1.45)
        .to(q("[data-aim]"), { opacity: 0, duration: 0.15 }, 1.4)
        .to(q("[data-flood]"), { scale: 1, rotate: 0, duration: 0.55, ease: "expo.out" }, 1.4)
        .to(badge, { scale: 1.08, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out" }, 1.4);

      /* Zavjesa se diže, znak leti u zaglavlje (mjeri se tada, pa je promjena veličine u redu). */
      const EXIT = 2.05;
      const LIFT = 1;
      tl.add(reveal, EXIT)
        .to(q("[data-panel]"), { yPercent: -100, duration: LIFT, ease: "expo.inOut" }, EXIT)
        .add(() => {
          self.add(() => {
            const target = document.querySelector("[data-nav-logo]")?.getBoundingClientRect();
            if (!target) {
              gsap.to(badge, { yPercent: -200, opacity: 0, duration: LIFT, ease: "expo.inOut" });
              return;
            }
            const from = badge.getBoundingClientRect();
            gsap.to(badge, {
              x: target.left + target.width / 2 - (from.left + from.width / 2),
              y: target.top + target.height / 2 - (from.top + from.height / 2),
              scale: target.width / from.width,
              duration: LIFT,
              ease: "expo.inOut",
            });
          });
        }, EXIT)
        .to({}, { duration: LIFT }, EXIT);
    }, node);

    const skip = () => tl?.progress(1);
    window.addEventListener("keydown", skip);
    node.addEventListener("pointerdown", skip);
    return () => {
      window.removeEventListener("keydown", skip);
      node.removeEventListener("pointerdown", skip);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={root} className="intro fixed inset-0 z-[90] cursor-pointer overflow-hidden" aria-hidden="true">
      <div data-panel className="grain absolute inset-0 overflow-hidden bg-night">
        <div className="tactical-grid absolute inset-0 opacity-60" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Splat data-flood seed={42} className="w-[400vmax] max-w-none shrink-0 text-paint-lime" />
        </div>
        <div data-flash className="absolute inset-0 bg-bone opacity-0" />
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="relative grid size-[min(62vw,22rem)] place-items-center">
          <div data-aim className="absolute inset-0">
            <svg data-ring viewBox="0 0 200 200" className="absolute inset-0 size-full text-paint-lime">
              <g fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="100" cy="100" r="92" strokeDasharray="4 6" />
                <circle cx="100" cy="100" r="78" />
                <path d="M100 0v30M100 170v30M0 100h30M170 100h30" strokeWidth="2.5" />
              </g>
            </svg>
            {["top-0 left-0 border-t-2 border-l-2", "top-0 right-0 border-t-2 border-r-2", "bottom-0 left-0 border-b-2 border-l-2", "right-0 bottom-0 border-r-2 border-b-2"].map(
              (pos) => (
                <span key={pos} data-corner className={`absolute size-8 border-bone ${pos}`} />
              ),
            )}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-badge src="/brand/badge-paintball.jpg" alt="" className="relative z-10 size-[58%] rounded-full" />
        </div>
      </div>
    </div>
  );
}
