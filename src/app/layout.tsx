import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { INTRO_GATE } from "@/components/motion/intro-gate";
import { isConcept, site } from "@/content/site";
import "./globals.css";

// Archivo sa osom širine: uski i teški za naslove, normalni za tekst. Jedna porodica, jedan glas.
const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// Mono samo za podatke: specifikacije, cijene, telefon.
const mono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jetbrains",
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
    images: ["/media/krov-objekat.jpg"],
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
      className={`${archivo.variable} ${mono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Kapija uvoda: odlučuje prije prvog iscrtavanja da li se uvod pušta (vidi Intro). */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_GATE }} />
      </head>
      <body>
        <a
          href="#sadrzaj"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[80] focus:bg-bone focus:px-4 focus:py-3 focus:text-ink"
        >
          Preskoči na sadržaj
        </a>
        {children}
      </body>
    </html>
  );
}
