"use client";

import { useSyncExternalStore, type ComponentProps } from "react";
import { site } from "@/content/site";

/*
 * Rezervacija ide preko poruke. Na telefonu je to Viber, jer ga ovdje svi
 * imaju. Na računaru viber:// bez instalirane aplikacije ne radi ništa, pa
 * tamo ide WhatsApp: wa.me se otvara i u pregledaču. Statički HTML kreće sa
 * WhatsApp-om (radi svuda), a na ekranu na dodir se odmah prebaci na Viber.
 */
const query = "(pointer: fine)";
const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

function useFinePointer() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => true);
}

/** Glavno dugme za rezervaciju: Viber na telefonu, WhatsApp na računaru. */
export function BookLink(props: Omit<ComponentProps<"a">, "href">) {
  const fine = useFinePointer();
  return <a {...props} href={fine ? site.phone.whatsapp : site.phone.viber} />;
}

const primary = "bg-blaze px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-bone";
const secondary =
  "border border-bone/40 px-6 py-3.5 transition-colors hover:border-bone hover:bg-bone hover:text-ink";

/** Viber i WhatsApp jedan pored drugog; prvi i naglašen je onaj koji na ovom uređaju radi sigurno. */
export function ChatButtons() {
  const fine = useFinePointer();
  const apps = [
    { label: "Viber", href: site.phone.viber },
    { label: "WhatsApp", href: site.phone.whatsapp },
  ];
  if (fine) apps.reverse();
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {apps.map((app, i) => (
        // Ključ je mjesto, ne aplikacija: isti element ostaje prvi, mijenja se samo sadržaj.
        <a key={i} href={app.href} className={i === 0 ? primary : secondary}>
          {app.label}
        </a>
      ))}
      <a href={site.instagram.paintball} className={secondary}>
        Instagram
      </a>
    </div>
  );
}
