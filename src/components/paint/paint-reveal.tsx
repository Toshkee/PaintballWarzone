"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ScrollTrigger, gsap, reducedMotion } from "../motion/gsap";
import { splatMask, type SplatOptions } from "./splat-shape";

type Props = SplatOptions & {
  seed: number;
  /** Tačka pogotka unutar okvira, 0–1 po širini i visini. */
  at?: [number, number];
  className?: string;
  children: ReactNode;
};

/**
 * Fotografija se pokaže kroz pogodak: kad okvir stigne na ekran, prvo se
 * vidi samo fleka (slika unutar oblika boje), pa se fleka razlije preko
 * cijelog okvira. Bez skripte ili uz smanjene pokrete slika je odmah tu.
 */
export function PaintReveal({ seed, at = [0.5, 0.5], className, children, ...options }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || reducedMotion()) return;
    const style = el.style;
    style.setProperty("mask-image", splatMask(seed, options));
    style.setProperty("-webkit-mask-image", splatMask(seed, options));
    style.setProperty("mask-repeat", "no-repeat");
    style.setProperty("-webkit-mask-repeat", "no-repeat");

    const state = { p: 0 };
    const draw = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const size = Math.max(w, h) * state.p;
      const pos = `${w * at[0] - size / 2}px ${h * at[1] - size / 2}px`;
      style.setProperty("mask-size", `${size}px ${size}px`);
      style.setProperty("-webkit-mask-size", `${size}px ${size}px`);
      style.setProperty("mask-position", pos);
      style.setProperty("-webkit-mask-position", pos);
    };
    const clear = () => {
      for (const p of ["mask-image", "mask-repeat", "mask-size", "mask-position"]) {
        style.removeProperty(p);
        style.removeProperty(`-webkit-${p}`);
      }
    };
    draw();

    const tl = gsap.timeline({ paused: true, onUpdate: draw, onComplete: clear });
    tl.to(state, { p: 0.95, duration: 0.32, ease: "expo.out" })
      .to(state, { p: 7, duration: 1.1, ease: "power2.in" }, "+=0.35");
    const trigger = ScrollTrigger.create({ trigger: el, start: "top 72%", once: true, onEnter: () => tl.play() });

    return () => {
      trigger.kill();
      tl.kill();
      clear();
    };
    // Oblik zavisi samo od seed-a; opcije su konstante na mjestu poziva.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seed]);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
