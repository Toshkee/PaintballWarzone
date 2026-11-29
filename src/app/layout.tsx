import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { INTRO_GATE } from "@/components/motion/intro-gate";
import { isConcept, site } from "@/content/site";
import "./globals.css";

// Barlow Condensed je blizu DIN slova iz logotipa "WARZONE".
const display = Barlow_Condensed({
  weight: ["600", "700", "800"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const sans = Barlow({
  weight: ["400", "500", "600"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Paintball i Airsoft Podgorica · Warzone",
    template: `%s · ${site.name}`,
  },
  description: site.description,
  ...(isConcept && { robots: { index: false, follow: false } }),
  openGraph: {
    type: "website",
    locale: "sr_ME",
    siteName: site.name,
  },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="sr-Latn-ME"
      className={`${display.variable} ${sans.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Kapija uvoda: odlučuje prije prvog iscrtavanja da li se uvod pušta (vidi Intro). */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_GATE }} />
      </head>
      <body>
        <a
          href="#sadrzaj"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[80] focus:bg-paint-lime focus:px-4 focus:py-3 focus:text-night"
        >
          Preskoči na sadržaj
        </a>
        {children}
      </body>
    </html>
  );
}
