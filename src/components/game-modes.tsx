"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { gameModes } from "@/content/home";
import { FieldDiagram, legendFor } from "./field-diagram";
import { ScrollTrigger, gsap, reducedMotion } from "./motion/gsap";

/* Skica se crta: oznake iskoče, pravci se iscrtaju (isprekidani se samo pojave), tekst uđe. */
function sketch(panel: Element) {
  const tl = gsap.timeline({ paused: true });
  tl.from(panel.querySelectorAll("[data-copy]"), { opacity: 0, y: 12, duration: 0.5, stagger: 0.05, ease: "expo.out" }, 0);
  tl.from(
    panel.querySelectorAll("[data-mark]"),
    { scale: 0, opacity: 0, transformOrigin: "50% 50%", duration: 0.35, stagger: 0.03, ease: "back.out(2.5)" },
    0,
  );
  panel.querySelectorAll<SVGPathElement>("[data-route]").forEach((path, i) => {
    if (path.getAttribute("stroke-dasharray")) {
      tl.from(path, { opacity: 0, duration: 0.4 }, 0.25 + i * 0.08);
    } else {
      tl.from(path, { drawSVG: "0%", duration: 0.6, ease: "power2.inOut" }, 0.25 + i * 0.08);
    }
  });
  return tl;
}

/**
 * Osam scenarija na jednoj velikoj tabli. Lista imena bira scenario, tabla
 * ga iscrta, a ispod su pravila i legenda. Na računaru je lista lijevo, a
 * tabla desno; na telefonu je tabla gore, a imena ispod nje u dvije kolone,
 * da se tabla vidi dok se bira. Strelice na tastaturi mijenjaju scenario.
 */
export function GameModes() {
  const [active, setActive] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const mode = gameModes[active];

  useEffect(() => {
    const el = panel.current;
    if (!el || reducedMotion()) return;
    const tl = sketch(el);
    /* Prva tabla se crta kad stigne na ekran, svaka sljedeća odmah. */
    const trigger = ScrollTrigger.isInViewport(el, 0.25)
      ? (tl.play(), null)
      : ScrollTrigger.create({ trigger: el, start: "top 75%", once: true, onEnter: () => tl.play() });
    /* revert, ne kill: vrati oznake u pravo stanje, inače ostanu sakrivene. */
    return () => {
      trigger?.kill();
      tl.revert();
    };
  }, [active]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = gameModes.length - 1;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? (active + 1) % gameModes.length
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? (active - 1 + gameModes.length) % gameModes.length
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="scenariji" aria-labelledby="scenariji-title" className="bg-ink px-5 py-24 text-bone md:px-10 md:py-36 lg:px-14">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-0">
        <div className="lg:col-span-4">
          <h2 id="scenariji-title" data-rise className="display text-h2">
            Osam
            <br />
            scenarija.
          </h2>
          <p className="mt-6 max-w-sm text-bone/75">
            Za obje igre, na istom terenu. Sudija objasni pravila prije svake partije, a mijenjate ih koliko hoćete.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Scenariji"
          aria-orientation="vertical"
          className="order-last grid grid-cols-2 gap-x-5 border-t border-line lg:order-none lg:col-span-4 lg:row-start-2 lg:mt-12 lg:grid-cols-1 lg:self-start"
        >
          {gameModes.map((m, i) => {
            const selected = i === active;
            return (
              <button
                key={m.name}
                ref={(node) => {
                  tabs.current[i] = node;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={selected}
                aria-controls={`${id}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={onKeyDown}
                className={`flex items-center justify-between gap-3 border-b border-line py-3.5 text-left font-medium transition-colors lg:display lg:py-3 lg:text-card ${
                  selected ? "text-bone" : "text-bone/40 hover:text-bone/75"
                }`}
              >
                {m.name}
                {/* Pogodak označava izabrani scenario. */}
                <span
                  aria-hidden="true"
                  className={`size-2.5 shrink-0 rounded-full transition-transform duration-300 lg:size-3 ${
                    selected ? "scale-100 bg-blaze" : "scale-0 bg-blaze"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div
          ref={panel}
          role="tabpanel"
          id={`${id}-panel`}
          aria-labelledby={`${id}-tab-${active}`}
          className="lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1 lg:self-center"
        >
          <div className="border border-line bg-ink-2 p-3 md:p-8">
            <FieldDiagram key={mode.name} mode={mode.name} />
          </div>
          <div className="mt-6 grid min-h-[10.5rem] content-start gap-x-10 gap-y-4 md:mt-8 md:min-h-0 md:grid-cols-[1fr_auto]">
            <div key={mode.name}>
              <h3 data-copy className="display text-h3">
                {mode.name}
              </h3>
              <p data-copy className="mt-3 max-w-xl text-lead text-bone/75">
                {mode.text}
              </p>
            </div>
            <ul aria-label="Legenda" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-bone/60 md:flex-col md:pt-2">
              {legendFor(mode.name).map((item) => (
                <li key={item.name} className="flex items-center gap-2">
                  <span aria-hidden="true" className="size-2 rounded-full" style={{ background: item.color }} />
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
