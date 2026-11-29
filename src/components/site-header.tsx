import { isConcept, navigation, site } from "@/content/site";

export function SiteHeader() {
  return (
    <header data-header className="fixed inset-x-0 top-0 z-50 border-b border-bone/10 bg-night/85 backdrop-blur-md">
      {isConcept && (
        <p className="bg-paint-lime py-1 text-center font-display text-xs font-bold tracking-[0.2em] text-night uppercase">
          Koncept · vaky.me
        </p>
      )}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5">
        <a href="#" className="flex items-center gap-3" aria-label={`${site.name}, na vrh`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-nav-logo src="/brand/badge-paintball.jpg" alt="" width={40} height={40} className="size-10 rounded-full" />
          <span className="font-display text-xl font-extrabold tracking-wider uppercase">Warzone</span>
        </a>
        <nav aria-label="Glavna navigacija" className="hidden lg:block">
          <ul className="flex gap-7 font-display text-sm font-semibold tracking-wider text-bone-dim uppercase">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-bone">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          data-magnet="0.2"
          href={site.phone.viber}
          className="bg-paint-lime px-4 py-2 font-display text-sm font-bold tracking-wider text-night uppercase transition-colors hover:bg-bone"
        >
          Rezerviši
        </a>
      </div>
    </header>
  );
}
