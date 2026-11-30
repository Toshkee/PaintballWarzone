import { isConcept, navigation, site } from "@/content/site";
import { BookLink } from "./book-link";
import { MobileMenu } from "./mobile-menu";

export function SiteHeader() {
  return (
    <header
      data-header
      className="fixed inset-x-0 top-0 z-50 transition-colors duration-500 data-[solid]:bg-ink/85 data-[solid]:backdrop-blur-md"
    >
      {isConcept && (
        <p className="bg-ink-3 py-1 text-center font-mono text-[0.68rem] text-bone-dim">Koncept · vaky.me</p>
      )}
      <div className="flex h-14 items-center justify-between gap-6 px-5 md:h-20 md:px-10 lg:px-14">
        <a href="#" className="flex items-center gap-3" aria-label={`${site.name}, na vrh`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/badge-paintball.jpg" alt="" width={36} height={36} className="size-8 rounded-full md:size-9" />
          <span className="display text-xl md:text-2xl">Warzone</span>
        </a>
        <nav aria-label="Glavna navigacija" className="hidden lg:block">
          <ul className="flex gap-8 text-sm text-bone/75">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-bone">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-6">
          <a href={site.phone.tel} className="hidden font-mono text-sm text-bone/75 hover:text-bone md:block">
            {site.phone.display}
          </a>
          <BookLink
            data-magnet="0.2"
            className="hidden border border-bone/40 px-4 py-2 text-sm font-medium md:inline-block transition-colors hover:border-bone hover:bg-bone hover:text-ink"
          >
            Rezerviši
          </BookLink>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
