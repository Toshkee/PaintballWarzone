"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { BookLink } from "./book-link";
import { ScrollTrigger, gsap, reducedMotion } from "./motion/gsap";
import { Splat } from "./paint/splat";

/**
 * Hero na betonu: veliki crni naslov, ispod snimak u okviru. Jedna zelena
 * fleka je već na uglu okvira i prelila se na beton; čim se krene niz
 * stranu, u snimak udari narandžasta. Snimak se pauzira van ekrana.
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

  useEffect(() => {
    const node = root.current;
    if (!node || reducedMotion()) return;
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(node);
      const frame = q("[data-frame]")[0];
      gsap.to(q("[data-frame] video"), {
        yPercent: 8,
        scale: 1.06,
        ease: "none",
        scrollTrigger: { trigger: frame, start: "top top", end: "bottom top", scrub: true },
      });
      /* Pogodak: kratak udarac, bez rasta kao balon. */
      const hit = q("[data-hit]")[0];
      gsap.set(hit, { autoAlpha: 0, scale: 0.35 });
      ScrollTrigger.create({
        start: 30,
        once: true,
        onEnter: () => gsap.to(hit, { autoAlpha: 1, scale: 1, duration: 0.22, ease: "power4.out" }),
      });
    }, node);
    return () => ctx.revert();
  }, []);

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
    <section ref={root} aria-labelledby="hero-title" className="px-5 pt-26 md:px-10 md:pt-32 lg:px-14">
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
        <h1 id="hero-title" className="display text-hero">
          Paintball
          <br />i airsoft.
        </h1>
        <div className="max-w-sm lg:pb-4">
          <p className="text-lead text-ink/80">
            Stara kasarna kod Milenijuma, Podgorica. Opremu dobijaš na licu mjesta, ti samo dovedi ekipu.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <BookLink
              data-magnet="0.2"
              className="bg-ink px-6 py-3.5 font-semibold text-concrete transition-colors hover:bg-blaze hover:text-ink"
            >
              Rezerviši termin
            </BookLink>
            <a href={site.phone.tel} className="font-mono text-sm text-ink/80 transition-colors hover:text-ink">
              {site.phone.display}
            </a>
          </div>
        </div>
      </div>

      <div className="relative mt-8 md:mt-12">
        <div data-frame className="relative h-[56svh] min-h-80 overflow-hidden bg-ink md:h-[70svh]">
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
          <div data-hit className="pointer-events-none absolute top-[14%] left-[8%] w-[46%] md:top-[6%] md:left-[22%] md:w-[24%]">
            <Splat seed={4127} color="var(--color-blaze)" direction={200} className="w-full" />
          </div>
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pauziraj snimak" : "Pusti snimak"}
            className="absolute top-4 left-4 grid size-9 place-items-center rounded-full bg-ink/70 text-concrete backdrop-blur-sm transition-colors hover:bg-ink"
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
        </div>
        {/* Fleka na uglu okvira, prelila se na beton. */}
        <Splat
          seed={918}
          color="var(--color-paint-lime)"
          direction={35}
          className="pointer-events-none absolute -right-[18vw] -bottom-[22vw] w-[52vw] md:-right-[8vw] md:-bottom-[12vw] md:w-[30vw]"
        />
      </div>
    </section>
  );
}
