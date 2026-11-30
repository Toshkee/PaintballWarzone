import { isConcept, navigation, site } from "@/content/site";
import { BookLink } from "./book-link";
import { MobileMenu } from "./mobile-menu";

/** Zaglavlje na betonu. Skloni se dok se skroluje nadolje, vrati se čim krene nagore (MotionStage). */
export function SiteHeader() {
  return (
    <header data-header className="fixed inset-x-0 top-0 z-50 bg-concrete/90 backdrop-blur-md">
      {isConcept && (
        <p className="bg-ink py-1 text-center font-mono text-[0.68rem] text-concrete/70">Koncept · vaky.me</p>
      )}
      <div className="flex h-16 items-center justify-between gap-6 px-5 md:h-20 md:px-10 lg:px-14">
        <a href="#" className="flex items-center gap-3" aria-label={`${site.name}, na vrh`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/badge-paintball.jpg" alt="" width={36} height={36} className="size-8 rounded-full md:size-9" />
          <span className="display text-2xl">Warzone</span>
        </a>
        <nav aria-label="Glavna navigacija" className="hidden lg:block">
          <ul className="flex gap-8 text-sm text-ink/70">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-ink">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-6">
          <a href={site.phone.tel} className="hidden font-mono text-sm text-ink/70 hover:text-ink md:block">
            {site.phone.display}
          </a>
          <BookLink
            data-magnet="0.2"
            className="hidden border border-ink px-4 py-2 text-sm font-medium transition-colors hover:bg-ink hover:text-concrete md:inline-block"
          >
            Rezerviši
          </BookLink>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
