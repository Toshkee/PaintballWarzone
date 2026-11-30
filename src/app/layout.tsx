import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import { isConcept, site } from "@/content/site";
import "./globals.css";

// Bricolage sa osama veličine i širine: težak i stisnut za naslove, običan za tekst. Jedna porodica, jedan glas.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz", "wdth"],
  variable: "--font-bricolage",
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
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="sr-Latn-ME"
      className={`${bricolage.variable} ${mono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body>
        <a
          href="#sadrzaj"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[80] focus:bg-ink focus:px-4 focus:py-3 focus:text-concrete"
        >
          Preskoči na sadržaj
        </a>
        {children}
      </body>
    </html>
  );
}
