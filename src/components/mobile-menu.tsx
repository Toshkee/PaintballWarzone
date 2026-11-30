"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { navigation, site } from "@/content/site";
import { SCROLL_LOCK, SCROLL_UNLOCK } from "./motion/gsap";

/**
 * Meni za telefon: dugme u zaglavlju otvara list preko cijelog ekrana sa
 * sekcijama i kontaktom. Escape ili klik na link ga zatvara; dok je otvoren,
 * strana se ne skroluje ispod njega. List ide direktno u <body>, jer zaglavlje
 * ima transform (sklanja se pri skrolu) pa bi `fixed` unutar njega bio pogrešan.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const trigger = button.current;
    window.dispatchEvent(new Event(SCROLL_LOCK));
    document.documentElement.style.overflow = "hidden";
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      window.dispatchEvent(new Event(SCROLL_UNLOCK));
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={button}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="meni"
        className="-mr-2 flex h-11 items-center gap-2 px-2 text-sm lg:hidden"
      >
        <span>Meni</span>
        <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
          <path d="M3 7h14M3 13h14" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>

      {open &&
        createPortal(
        <div
          id="meni"
          role="dialog"
          aria-modal="true"
          aria-label="Meni"
          data-lenis-prevent
          className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-concrete px-5 text-ink pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] lg:hidden"
        >
          <div className="flex h-11 items-center justify-between">
            <span className="display text-2xl">Warzone</span>
            <button type="button" onClick={() => setOpen(false)} className="-mr-2 flex h-11 items-center gap-2 px-2 text-sm">
              <span>Zatvori</span>
              <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
          <nav aria-label="Sekcije" className="mt-10">
            <ul className="border-t border-ink/20">
              {navigation.map((item, i) => (
                <li key={item.href} className="border-b border-ink/20">
                  <a
                    ref={i === 0 ? firstLink : undefined}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="display block py-4 text-h3"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto pt-10">
            <a href={site.phone.tel} className="block font-mono text-phone">
              {site.phone.display}
            </a>
            <a href={site.phone.whatsapp} className="mt-5 block bg-blaze py-4 text-center font-semibold text-ink">
              Rezerviši na WhatsAppu
            </a>
          </div>
        </div>,
          document.body,
        )}
    </>
  );
}
