/** Dok je true, sajt je koncept za klijenta: noindex i traka "Koncept". */
export const isConcept = true;

const phoneDigits = "38269838200";

/**
 * Poruka koja se sama upiše kad neko krene da rezerviše, da u prvoj poruci
 * stigne sve što treba za termin. WhatsApp to podržava (?text=); Viberov
 * &draft= nije zvanično dokumentovan za obične brojeve, pa ga Viber može
 * i preskočiti.
 */
const bookingText = encodeURIComponent("Zdravo! Želim termin.\nIgra: paintball / airsoft\nBroj igrača: \nDan: ");

export const site = {
  name: "Warzone Podgorica",
  url: "https://paintballwarzone.me", // TODO: pravi domen
  description:
    "Paintball i airsoft u Podgorici. Rođendani, team building i igra sa ekipom na terenu stare kasarne. Oprema uključena.",
  themeColor: "#0c0d0b",
  phone: {
    display: "069 838 200",
    tel: `tel:+${phoneDigits}`,
    viber: `viber://chat?number=%2B${phoneDigits}&draft=${bookingText}`,
    whatsapp: `https://wa.me/${phoneDigits}?text=${bookingText}`,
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
  { href: "#razlika", label: "Igre" },
  { href: "#cijene", label: "Cijene" },
  { href: "#scenariji", label: "Scenariji" },
  { href: "#pitanja", label: "Pitanja" },
  { href: "#lokacija", label: "Lokacija" },
] as const;
