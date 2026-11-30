"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { BookLink } from "./book-link";
import { INTRO_REVEAL, ScrollTrigger, SplitText, gsap, reducedMotion } from "./motion/gsap";

/**
 * Hero: njihov snimak sa terena kasarne preko cijelog ekrana. Na velikom
 * ekranu ide vodoravna montaža, na telefonu vertikalna (scripts/video.sh).
 *
 * Ispod uvoda naslov izlazi red po red. Dok se skroluje, kadar se uvuče u
 * zaobljen okvir i malo udalji, a tekst ode nagore. Uz smanjene pokrete
 * snimak ne kreće sam; dugme za pauzu je uvijek tu.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v || reducedMotion()) return;
    v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, []);

  /* Ulaz ispod uvoda. Bez uvoda (druga posjeta) sve je odmah tu. */
  useEffect(() => {
    const node = root.current;
    if (!node || !document.documentElement.dataset.intro || reducedMotion()) return;
    let ctx: gsap.Context | undefined;
    const splits: SplitText[] = [];
    const play = () => {
      ctx = gsap.context(() => {
        const q = gsap.utils.selector(node);
        gsap.set(q("[data-hero-in]"), { visibility: "visible" });
        const split = SplitText.create(q("[data-hero-title]")[0], { type: "lines", mask: "lines" });
        splits.push(split);
        gsap.from(split.lines, { yPercent: 105, duration: 1.4, stagger: 0.1, ease: "expo.out", delay: 0.55 });
        gsap.from(q("[data-hero-fade]"), { y: 20, opacity: 0, duration: 1.1, stagger: 0.08, ease: "expo.out", delay: 0.9 });
        gsap.from(q("[data-media] video"), { scale: 1.18, duration: 2.6, ease: "expo.out" });
      }, node);
    };
    window.addEventListener(INTRO_REVEAL, play, { once: true });
    return () => {
      window.removeEventListener(INTRO_REVEAL, play);
      splits.forEach((s) => s.revert());
      ctx?.revert();
    };
  }, []);

  /* Skrol: kadar se uvlači u okvir, tekst odlazi brže od snimka. */
  useEffect(() => {
    const node = root.current;
    if (!node || reducedMotion()) return;
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(node);
      const scrollTrigger = { trigger: node, start: "top top", end: "bottom top", scrub: true };
      gsap.fromTo(
        q("[data-media]"),
        { clipPath: "inset(0vh 0vw 0vh 0vw round 0px)" },
        { clipPath: "inset(6vh 4vw 0vh 4vw round 28px)", ease: "none", scrollTrigger },
      );
      gsap.to(q("[data-media] video"), { scale: 1.08, yPercent: 8, ease: "none", scrollTrigger: { ...scrollTrigger } });
      gsap.to(q("[data-hero-copy]"), { yPercent: -30, opacity: 0, ease: "none", scrollTrigger: { ...scrollTrigger, end: "60% top" } });
    }, node);
    return () => ctx.revert();
  }, []);

  /* Snimak ne troši bateriju dok nije na ekranu. */
  useEffect(() => {
    const node = root.current;
    const v = video.current;
    if (!node || !v) return;
    const trigger = ScrollTrigger.create({
      trigger: node,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => {
        if (!self.isActive) v.pause();
        else if (v.dataset.wanted === "1" && !reducedMotion()) v.play().catch(() => {});
      },
    });
    return () => trigger.kill();
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      v.dataset.wanted = "1";
      v.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      v.dataset.wanted = "0";
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section ref={root} data-hero aria-labelledby="hero-title" className="relative isolate h-svh min-h-[36rem] overflow-hidden">
      <div data-media className="absolute inset-0 -z-10 overflow-hidden bg-ink">
        <video
          ref={video}
          data-wanted="1"
          muted
          loop
          playsInline
          preload="auto"
          poster="/video/hero-wide.jpg"
          aria-label="Snimak sa terena: ekipe u maskama na krovu stare kasarne"
          className="size-full object-cover"
        >
          <source src="/video/hero-tall.mp4" type="video/mp4" media="(max-aspect-ratio: 3/4)" />
          <source src="/video/hero-wide.mp4" type="video/mp4" />
        </video>
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <div className="film-grain" />
        </div>
        <div aria-hidden="true" className="vignette" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/40" />
      </div>

      <div data-hero-copy className="flex h-full flex-col justify-end px-5 pb-24 md:px-10 md:pb-12 lg:px-14">
        <div data-hero-in className="grid items-end gap-6 lg:grid-cols-[1fr_auto] lg:gap-16">
          <h1 id="hero-title" data-hero-title className="display text-hero">
            Paintball
            <br />i airsoft
          </h1>
          <div className="max-w-sm lg:pb-4">
            <p data-hero-fade className="text-lead text-bone/90">
              Stara kasarna kod Milenijuma, Podgorica. Opremu dobijaš na licu mjesta, ti samo dovedi ekipu.
            </p>
            <div data-hero-fade className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <BookLink
                data-magnet="0.2"
                className="bg-blaze px-6 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-bone"
              >
                Rezerviši termin
              </BookLink>
              <a href={site.phone.tel} className="font-mono text-sm text-bone/85 transition-colors hover:text-bone">
                {site.phone.display}
              </a>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pauziraj snimak" : "Pusti snimak"}
        className="absolute top-24 right-5 z-10 md:top-28 grid size-9 place-items-center rounded-full border border-bone/30 text-bone/80 transition-colors hover:border-bone hover:text-bone md:right-10 lg:right-14"
      >
        {playing ? (
          <svg viewBox="0 0 16 16" className="size-3" aria-hidden="true">
            <path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" className="size-3" aria-hidden="true">
            <path d="M5 3l8 5-8 5z" fill="currentColor" />
          </svg>
        )}
      </button>
    </section>
  );
}
