import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink px-5 pt-10 pb-28 text-sm text-bone-dim md:px-10 md:pb-10 lg:px-14">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/badge-paintball.jpg" alt="" width={28} height={28} className="size-7 rounded-full" />
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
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
