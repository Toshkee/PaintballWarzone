import type { ComponentProps } from "react";
import { site } from "@/content/site";

/*
 * Rezervacija ide preko WhatsApp poruke sa već upisanim pitanjima (igra,
 * broj igrača, dan). wa.me radi i na telefonu i na računaru (u pregledaču).
 */

/** Glavno dugme za rezervaciju. */
export function BookLink(props: Omit<ComponentProps<"a">, "href">) {
  return <a {...props} href={site.phone.whatsapp} />;
}

const primary = "bg-blaze px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-bone";
const secondary =
  "border border-bone/40 px-6 py-3.5 transition-colors hover:border-bone hover:bg-bone hover:text-ink";

/** Dugmad u kontaktu: WhatsApp naglašen, Instagram pored. */
export function ChatButtons() {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <a href={site.phone.whatsapp} className={primary}>
        WhatsApp
      </a>
      <a href={site.instagram.paintball} className={secondary}>
        Instagram
      </a>
    </div>
  );
}
