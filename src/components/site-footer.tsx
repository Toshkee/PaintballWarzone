import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="overflow-hidden pt-20 pb-28 md:pb-14">
      <p
        data-rise
        aria-hidden="true"
        className="px-3 text-center font-display text-[24vw] leading-[0.8] font-extrabold tracking-tight text-olive-900 uppercase"
      >
        Warzone
      </p>
      <div className="mx-auto mt-10 flex max-w-7xl flex-wrap items-center justify-between gap-6 border-t border-bone/15 px-5 pt-8 text-sm text-bone-dim">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul className="flex flex-wrap gap-6">
          <li><a className="hover:text-bone" href={site.instagram.paintball}>Instagram · Paintball</a></li>
          <li><a className="hover:text-bone" href={site.instagram.airsoft}>Instagram · Airsoft</a></li>
          <li><a className="hover:text-bone" href={site.facebook}>Facebook</a></li>
        </ul>
        <p>
          Sajt: <a className="hover:text-bone" href="https://www.vaky.me">vaky.me</a>
        </p>
      </div>
    </footer>
  );
}
