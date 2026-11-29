"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { INTRO_REVEAL, ScrollTrigger, SplitText, gsap, reducedMotion } from "./motion/gsap";

/**
 * Hero: njihov snimak sa terena kasarne (Instagram reel, april 2023) i veliki
 * naslov. Na velikom ekranu snimak stoji kao visoki kadar desno, jer je
 * izvor vertikalan; na telefonu popuni cijeli ekran iza teksta.
 *
 * Ispod zavjese uvoda kadar se otvara odozdo, a naslov izlazi red po red.
 * Dok se skroluje, kadar se lagano pomjera i približava. Uz smanjene pokrete
 * snimak ne kreće sam, a dugme za pauzu je uvijek tu.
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

  /* Ulaz ispod zavjese uvoda. Bez uvoda (druga posjeta) sve je odmah tu. */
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
        gsap.from(split.lines, { yPercent: 110, duration: 1.3, stagger: 0.09, ease: "expo.out", delay: 0.25 });
        gsap.from(q("[data-frame]"), { clipPath: "inset(100% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" });
        gsap.from(q("[data-frame] video"), { scale: 1.35, duration: 2, ease: "expo.out" });
        gsap.from(q("[data-hero-fade]"), { y: 24, opacity: 0, duration: 1, stagger: 0.07, ease: "expo.out", delay: 0.7 });
      }, node);
    };
    window.addEventListener(INTRO_REVEAL, play, { once: true });
    return () => {
      window.removeEventListener(INTRO_REVEAL, play);
      splits.forEach((s) => s.revert());
      ctx?.revert();
    };
  }, []);

  /* Skrol: kadar se pomjera sporije od strane i približava se. */
  useEffect(() => {
    const node = root.current;
    if (!node || reducedMotion()) return;
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(node);
      const scrollTrigger = { trigger: node, start: "top top", end: "bottom top", scrub: true };
      gsap.to(q("[data-frame] video"), { scale: 1.12, yPercent: 6, ease: "none", scrollTrigger });
      gsap.to(q("[data-hero-copy]"), { yPercent: -18, ease: "none", scrollTrigger: { ...scrollTrigger } });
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
        else if (v.dataset.wanted === "1") v.play().catch(() => {});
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
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="relative isolate min-h-svh overflow-hidden md:grid md:grid-cols-[minmax(0,1fr)_auto] md:bg-olive-900"
    >
      {/* Kadar: na telefonu pozadina cijelog heroja, na velikom ekranu visoki prozor desno. */}
      <div
        data-frame
        className="absolute inset-0 -z-10 overflow-hidden md:relative md:inset-auto md:z-0 md:h-svh md:w-[min(56.25svh,42vw)]"
      >
        <video
          ref={video}
          data-wanted="1"
          muted
          loop
          playsInline
          preload="metadata"
          poster="/video/hero-poster.jpg"
          aria-label="Snimak sa terena: ekipa u maskama na krovu stare kasarne"
          className="size-full object-cover"
        >
          <source src="/video/hero-540.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/video/hero-720.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/65 to-night/15 md:hidden" />
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pauziraj snimak" : "Pusti snimak"}
          className="absolute top-24 right-4 z-10 grid size-10 place-items-center rounded-full bg-night/60 text-bone backdrop-blur-sm transition-colors hover:bg-night md:top-auto md:right-5 md:bottom-5"
        >
          {playing ? (
            <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
              <path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
              <path d="M5 3l8 5-8 5z" fill="currentColor" />
            </svg>
          )}
        </button>
      </div>

      <div
        data-hero-copy
        className="flex min-h-svh flex-col justify-end px-5 pt-32 pb-12 md:order-first md:px-10 md:pb-14 lg:px-14"
      >
        <div data-hero-in>
          <h1
            id="hero-title"
            data-hero-title
            className="font-display text-[clamp(3.6rem,10.5vw,11rem)] leading-[0.82] font-extrabold tracking-[-0.01em] uppercase"
          >
            <span className="text-paint-lime">Paintball</span>
            <br />i airsoft
            <br />u Podgorici
          </h1>
          <div className="mt-8 flex flex-col gap-8 md:mt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <p data-hero-fade className="max-w-md text-lg text-bone/90 md:text-xl">
              Teren je stara kasarna kod Milenijuma. Opremu dobijaš na licu mjesta, ti samo dovedi ekipu.
            </p>
            <div data-hero-fade className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                data-magnet="0.2"
                href={site.phone.viber}
                className="bg-paint-lime px-6 py-4 font-display text-lg font-bold tracking-wider text-night uppercase transition-colors hover:bg-bone"
              >
                Rezerviši termin
              </a>
              <a
                href={site.phone.tel}
                className="font-display text-lg font-bold tracking-wider text-bone underline decoration-bone/30 underline-offset-8 transition-colors hover:decoration-paint-lime"
              >
                {site.phone.display}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
