"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { INTRO_REVEAL, SCROLL_LOCK, SCROLL_UNLOCK, ScrollTrigger, SplitText, finePointer, gsap, reducedMotion } from "./gsap";

/**
 * Režija cijele strane: glatko skrolovanje i opšti efekti po atributima.
 *
 * - `data-reveal`: blok ispod pregiba izlazi odozdo kad stigne na ekran.
 * - `data-rise`: naslov izlazi red po red iz svoje osnovne linije.
 * - `data-scrub-words`: tekst se "pali" riječ po riječ dok se skroluje.
 * - `data-magnet`: dugme se naginje ka mišu.
 *
 * Ono što je već na ekranu pri učitavanju se ne dira, da ništa ne trepne.
 * Uz smanjene pokrete ništa od ovoga se ne pokreće.
 */
export function MotionStage() {
  useEffect(() => {
    if (reducedMotion()) return;

    const lenis = new Lenis({ anchors: { offset: -88 }, autoRaf: false });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    /* Uvod drži stranu mirnom dok se zavjesa ne digne. */
    if (document.documentElement.dataset.intro) lenis.stop();
    const release = () => lenis.start();
    const hold = () => lenis.stop();
    window.addEventListener(INTRO_REVEAL, release);
    window.addEventListener(SCROLL_LOCK, hold);
    window.addEventListener(SCROLL_UNLOCK, release);

    const belowFold = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.9;

    const ctx = gsap.context(() => {
      /* Zaglavlje: providno preko heroja, puno ispod njega; skloni se dok se
         skroluje nadolje, vrati se čim krene nagore. */
      const header = document.querySelector<HTMLElement>("[data-header]");
      let hidden = false;
      if (header) {
        ScrollTrigger.create({
          start: () => window.innerHeight * 0.85,
          end: "max",
          onToggle: (self) => header.toggleAttribute("data-solid", self.isActive),
        });
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const hide = self.direction === 1 && self.scroll() > 480;
            if (hide === hidden) return;
            hidden = hide;
            gsap.to(header, { yPercent: hide ? -100 : 0, duration: 0.45, ease: "power3.out", overwrite: "auto" });
          },
        });
      }

      /* Paralaksa: `data-speed` je koliko brže (+) ili sporije (−) element ide od strane. */
      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        const speed = Number(el.dataset.speed) || 0;
        gsap.fromTo(
          el,
          { yPercent: speed * 12 },
          { yPercent: speed * -12, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });

      /* Fotografije se otvaraju odozdo, slika unutra se malo smiri. */
      gsap.utils.toArray<HTMLElement>("[data-unveil]").forEach((frame) => {
        const img = frame.querySelector("img");
        const tl = gsap.timeline({ paused: true });
        tl.fromTo(frame, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" });
        if (img) tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: "expo.out" }, 0.1);
        ScrollTrigger.create({ trigger: frame, start: "top 85%", once: true, onEnter: () => tl.play() });
      });

      /* Brojevi telefona se "slože" kad stignu na ekran. */
      gsap.utils.toArray<HTMLElement>("[data-scramble]").forEach((el) => {
        const text = el.textContent ?? "";
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          once: true,
          onEnter: () => gsap.to(el, { duration: 1.3, scrambleText: { text, chars: "0123456789", revealDelay: 0.35, speed: 0.5 } }),
        });
      });

      const later = gsap.utils.toArray<HTMLElement>("[data-reveal]").filter(belowFold);
      if (later.length) {
        gsap.set(later, { y: 56, opacity: 0 });
        ScrollTrigger.batch(later, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.08,
              ease: "expo.out",
              clearProps: "transform,opacity",
            }),
        });
      }
    });

    /* Naslovi se dijele na redove tek kad font stigne, inače se mjere u rezervnom. */
    const splits: SplitText[] = [];
    let fontCtx: gsap.Context | undefined;
    let gone = false;
    document.fonts.ready.then(() => {
      if (gone) return;
      fontCtx = gsap.context(() => {
        gsap.utils
          .toArray<HTMLElement>("[data-rise]")
          .filter(belowFold)
          .forEach((title) => {
            const split = SplitText.create(title, { type: "lines", mask: "lines" });
            splits.push(split);
            gsap.set(split.lines, { yPercent: 115 });
            ScrollTrigger.create({
              trigger: title,
              start: "top 88%",
              once: true,
              onEnter: () =>
                gsap.to(split.lines, {
                  yPercent: 0,
                  duration: 1.1,
                  stagger: 0.1,
                  ease: "expo.out",
                  onComplete: () => split.revert(),
                }),
            });
          });

        gsap.utils.toArray<HTMLElement>("[data-scrub-words]").forEach((el) => {
          const split = SplitText.create(el, { type: "words" });
          splits.push(split);
          gsap.fromTo(
            split.words,
            { opacity: 0.12 },
            {
              opacity: 1,
              stagger: 0.1,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 50%", scrub: true },
            },
          );
        });
      });
    });

    /* Magnetna dugmad, samo za miš. */
    const magnets = finePointer()
      ? gsap.utils.toArray<HTMLElement>("[data-magnet]").map((el) => {
          const pull = Number(el.dataset.magnet) || 0.3;
          const x = gsap.quickTo(el, "x", { duration: 0.7, ease: "power3" });
          const y = gsap.quickTo(el, "y", { duration: 0.7, ease: "power3" });
          const move = (e: PointerEvent) => {
            const box = el.getBoundingClientRect();
            x((e.clientX - (box.left + box.width / 2)) * pull);
            y((e.clientY - (box.top + box.height / 2)) * pull);
          };
          const leave = () => {
            x(0);
            y(0);
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          return () => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
            gsap.set(el, { clearProps: "transform" });
          };
        })
      : [];

    return () => {
      gone = true;
      fontCtx?.revert();
      splits.forEach((split) => split.revert());
      ctx.revert();
      magnets.forEach((undo) => undo());
      window.removeEventListener(INTRO_REVEAL, release);
      window.removeEventListener(SCROLL_LOCK, hold);
      window.removeEventListener(SCROLL_UNLOCK, release);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}
