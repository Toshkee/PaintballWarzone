import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/* Jedna registracija za cijelu stranu. Uvoze je samo klijentske komponente. */
if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, DrawSVGPlugin);

export { gsap, ScrollTrigger, SplitText };

/** Da li je posjetilac tražio manje pokreta. Čita se u trenutku animacije, ne kešira se. */
export function reducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Miš ili trackpad, ne prst. */
export function finePointer(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/** Meni za telefon traži da strana stane ispod njega, i da nastavi kad se zatvori. */
export const SCROLL_LOCK = "wz:scroll-lock";
export const SCROLL_UNLOCK = "wz:scroll-unlock";

/** Uvod je počeo da se diže (ili ga nema u ovoj posjeti): hero može da izađe. */
export const INTRO_REVEAL = "wz:intro-reveal";
