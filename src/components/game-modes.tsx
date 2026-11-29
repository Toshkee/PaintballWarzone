"use client";

import { useEffect, useRef } from "react";
import { gameModes } from "@/content/home";
import { FieldDiagram } from "./field-diagram";
import { ScrollTrigger, gsap, reducedMotion } from "./motion/gsap";

/**
 * Osam scenarija, svaki sa skicom terena. Na velikom ekranu sekcija se zakuca
 * i kartice prolaze vodoravno dok se skroluje; skica se iscrta kad kartica
 * stigne. Na telefonu (i bez skripte) je to red koji se prevlači prstom.
 */
export function GameModes() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = root.current;
    if (!node || reducedMotion()) return;

    /* Skica: oznake iskoče, pravci se iscrtaju (isprekidani se samo pojave). */
    const sketch = (card: Element) => {
      const tl = gsap.timeline({ paused: true });
      tl.from(card.querySelectorAll("[data-mark]"), {
        scale: 0,
        opacity: 0,
        transformOrigin: "50% 50%",
        duration: 0.35,
        stagger: 0.03,
        ease: "back.out(2.5)",
      });
      card.querySelectorAll<SVGPathElement>("[data-route]").forEach((path, i) => {
        if (path.getAttribute("stroke-dasharray")) {
          tl.from(path, { opacity: 0, duration: 0.4 }, 0.25 + i * 0.08);
        } else {
          tl.from(path, { drawSVG: "0%", duration: 0.6, ease: "power2.inOut" }, 0.25 + i * 0.08);
        }
      });
      return tl;
    };

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const q = gsap.utils.selector(node);
      const track = q("[data-track]")[0] as HTMLElement;
      track.style.overflowX = "visible";
      const distance = () => track.scrollWidth - track.clientWidth;
      const slide = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: q("[data-pin]")[0],
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
      gsap.to(q("[data-progress]"), {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: q("[data-pin]")[0], start: "top top", end: () => `+=${distance()}`, scrub: 0.8 },
      });
      q("[data-mission]").forEach((card) => {
        const tl = sketch(card);
        ScrollTrigger.create({
          trigger: card,
          containerAnimation: slide,
          start: "left 85%",
          once: true,
          onEnter: () => tl.play(),
        });
      });
      return () => {
        track.style.overflowX = "";
      };
    });

    /* Telefon: skice se iscrtaju kad sekcija stigne, traka prati prevlačenje. */
    mm.add("(max-width: 1023px)", () => {
      const track = node.querySelector<HTMLElement>("[data-track]")!;
      const bar = node.querySelector<HTMLElement>("[data-progress]")!;
      const timelines = [...node.querySelectorAll("[data-mission]")].map(sketch);
      ScrollTrigger.create({
        trigger: track,
        start: "top 80%",
        once: true,
        onEnter: () => timelines.forEach((tl, i) => tl.delay(i * 0.15).play()),
      });
      const update = () => {
        const max = track.scrollWidth - track.clientWidth;
        gsap.to(bar, { scaleX: Math.max(0.08, max > 0 ? track.scrollLeft / max : 0), duration: 0.3, overwrite: true });
      };
      track.addEventListener("scroll", update, { passive: true });
      return () => track.removeEventListener("scroll", update);
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="scenariji" aria-labelledby="scenariji-title" className="relative border-y border-line bg-ink-2">
      <div data-pin className="flex flex-col justify-center overflow-hidden py-20 md:py-28 lg:min-h-svh lg:pt-28 lg:pb-16">
        <div className="flex w-full flex-wrap items-end justify-between gap-8 px-5 md:px-10 lg:px-14">
          <h2 id="scenariji-title" data-rise className="display text-h2">
            Osam
            <br />
            scenarija
          </h2>
          <div className="w-full max-w-sm">
            <p className="text-bone/80">
              Za obje igre, na istom terenu. Sudija objasni pravila prije svake partije, a mijenjate ih koliko hoćete.
            </p>
            <div aria-hidden="true" className="mt-5 h-px bg-line">
              <div data-progress className="h-full origin-left scale-x-[0.08] bg-bone" />
            </div>
          </div>
        </div>

        <ol
          data-track
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 scroll-px-5 [scrollbar-width:none] md:px-10 lg:px-14"
        >
          {gameModes.map((mode) => (
            <li
              key={mode.name}
              data-mission
              className="flex w-[82vw] shrink-0 snap-start flex-col border border-line bg-ink sm:w-[26rem]"
            >
              <div className="border-b border-line p-6">
                <FieldDiagram mode={mode.name} />
              </div>
              <div className="p-6">
                <h3 className="display text-h3">{mode.name}</h3>
                <p className="mt-3 leading-snug text-bone/75">{mode.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
