import { site } from "@/content/site";

/** Stalna traka na telefonu: poziv, Viber, WhatsApp. */
export function MobileContactBar() {
  return (
    <nav
      aria-label="Brzi kontakt"
      className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-line bg-ink/95 pb-[env(safe-area-inset-bottom)] text-sm font-medium text-bone backdrop-blur-md md:hidden"
    >
      <a href={site.phone.tel} className="py-4 text-center">Pozovi</a>
      <a href={site.phone.viber} className="bg-blaze py-4 text-center text-ink">Viber</a>
      <a href={site.phone.whatsapp} className="py-4 text-center">WhatsApp</a>
    </nav>
  );
}
