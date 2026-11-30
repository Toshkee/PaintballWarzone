# Warzone Podgorica: paintball i airsoft

Sajt na jednoj strani za Paintball Warzone i Airsoft Warzone iz Podgorice. Vaky paket Start.

- Next.js 16 (App Router, statički export u `out/`), Tailwind CSS 4, TypeScript
- Hosting: Cloudflare Pages (`out/`, zaglavlja u `public/_headers`)

## Komande

```bash
npm run dev     # http://localhost:3000
npm run build   # statički sajt u out/
npm run lint
```

## Gdje je šta

- `src/content/site.ts`: ime, telefon, linkovi, lokacija, `isConcept` (noindex + traka "Koncept")
- `src/content/home.ts`: poređenje igara, scenariji, ponuda sa cijenama, pitanja
- `src/components/`: sekcije strane
- `assets/source/brand/`: logotipi kako su stigli od klijenta
- `BRIEF.md`: šta je preuzeto sa Instagrama i šta još treba od vlasnika

Sve što čeka vlasnika označeno je sa `TODO` (`grep -rn TODO src`).
