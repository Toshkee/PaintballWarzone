import { site } from "@/content/site";

/** Stalna traka na telefonu: poziv, Viber, WhatsApp. */
export function MobileContactBar() {
  return (
    <nav
      aria-label="Brzi kontakt"
      className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-bone/15 bg-night pb-[env(safe-area-inset-bottom)] font-display text-sm font-bold tracking-wider uppercase md:hidden"
    >
      <a href={site.phone.tel} className="bg-paint-lime py-4 text-center text-night">Pozovi</a>
      <a href={site.phone.viber} className="py-4 text-center">Viber</a>
      <a href={site.phone.whatsapp} className="py-4 text-center">WhatsApp</a>
    </nav>
  );
}
