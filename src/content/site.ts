/** Dok je true, sajt je koncept za klijenta: noindex i traka "Koncept". */
export const isConcept = true;

const phoneDigits = "38269838200";

export const site = {
  name: "Warzone Podgorica",
  url: "https://paintballwarzone.me", // TODO: pravi domen
  description:
    "Paintball i airsoft u Podgorici. Rođendani, team building i igra sa ekipom na terenu stare kasarne. Oprema uključena.",
  themeColor: "#12160d",
  phone: {
    display: "069 838 200",
    tel: `tel:+${phoneDigits}`,
    viber: `viber://chat?number=%2B${phoneDigits}`,
    whatsapp: `https://wa.me/${phoneDigits}`,
  },
  instagram: {
    paintball: "https://www.instagram.com/paintball_warzone_pg/",
    airsoft: "https://www.instagram.com/airsoft_warzone_pg/",
  },
  facebook: "https://www.facebook.com/292943827479851",
  // TODO: tačan pin od vlasnika. Sa Instagrama: "Stara kasarna kod Milenijuma".
  location: {
    label: "Stara kasarna kod Milenijuma",
    city: "Podgorica",
    mapsUrl: "",
  },
} as const;

export const navigation = [
  { href: "#razlika", label: "Paintball ili airsoft" },
  { href: "#scenariji", label: "Scenariji" },
  { href: "#ponuda", label: "Rođendani i team building" },
  { href: "#cijene", label: "Cijene" },
  { href: "#lokacija", label: "Lokacija" },
] as const;
