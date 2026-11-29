"use client";

import { useEffect, useRef } from "react";
import { INTRO_REVEAL, gsap } from "./motion/gsap";

/**
 * Uvod: ekran je crn, pa se u sredini otvori pogled kroz nišan na snimak
 * terena. Kratko zastane, a onda se otvor raširi preko cijelog ekrana i
 * otkrije hero. Oko 2,6 s, samo u prvoj posjeti; klik ili taster ga završava.
 * Crni sloj ima rupu (CSS maska) čiji poluprečnik je promjenljiva --r.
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
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(node);
      const panel = q("[data-panel]")[0];
      const scope = q("[data-scope]")[0];
      const scopeSize = Math.min(window.innerWidth, window.innerHeight) * 0.21;
      const full = Math.hypot(window.innerWidth, window.innerHeight) * 0.6;

      gsap.set(panel, { "--r": "0px" });
      gsap.set(scope, { width: 0, height: 0, opacity: 0 });

      tl = gsap.timeline({ onComplete: finish });
      tl.to(panel, { "--r": `${scopeSize}px`, duration: 0.9, ease: "expo.out" }, 0.25)
        .to(scope, { width: scopeSize * 2, height: scopeSize * 2, opacity: 1, duration: 0.9, ease: "expo.out" }, 0.25)
        /* Mirno disanje nišana prije otvaranja. */
        .to(scope, { x: 6, y: -4, duration: 0.5, ease: "sine.inOut" }, 1.1)
        .to(scope, { x: 0, y: 0, duration: 0.35, ease: "sine.inOut" }, 1.6)
        .add(reveal, 1.85)
        .to(panel, { "--r": `${full}px`, duration: 1.1, ease: "expo.inOut" }, 1.85)
        .to(scope, { width: full * 2, height: full * 2, opacity: 0, duration: 1.1, ease: "expo.inOut" }, 1.85);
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
    <div ref={root} className="intro fixed inset-0 z-[90] cursor-pointer" aria-hidden="true">
      <div
        data-panel
        className="absolute inset-0 bg-ink"
        style={{
          maskImage: "radial-gradient(circle at 50% 50%, transparent var(--r), #000 calc(var(--r) + 1px))",
          WebkitMaskImage: "radial-gradient(circle at 50% 50%, transparent var(--r), #000 calc(var(--r) + 1px))",
        }}
      />
      <div className="absolute inset-0 grid place-items-center">
        <svg data-scope viewBox="0 0 200 200" className="text-bone">
          <g fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke">
            <circle cx="100" cy="100" r="99" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
            <path d="M100 8V84M100 116V192M8 100H84M116 100H192" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <path d="M92 100H108M100 92V108" strokeWidth="1" opacity="0.6" vectorEffect="non-scaling-stroke" />
          </g>
          <circle cx="100" cy="100" r="1.6" fill="var(--color-blaze)" />
        </svg>
      </div>
    </div>
  );
}
