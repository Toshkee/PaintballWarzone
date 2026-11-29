// Sadržaj početne strane. Izvor: Instagram profili @paintball_warzone_pg i
// @airsoft_warzone_pg (pročitano 29.11.2026), vidi BRIEF.md.
// Sve označeno sa TODO potvrđuje vlasnik prije objave.

export type Sport = "paintball" | "airsoft";

export type Game = {
  sport: Sport;
  title: string;
  line: string;
  image: { src: string; alt: string };
  specs: { label: string; value: string }[];
};

/** Dvije igre jedna pored druge. TODO: vlasnik potvrđuje uzrast i opremu za airsoft. */
export const games: Game[] = [
  {
    sport: "paintball",
    title: "Paintball",
    line: "Boja ne laže. Brza, glasna igra u kojoj se svaki pogodak vidi na kombinezonu.",
    image: { src: "/media/maske-nebo.jpg", alt: "Dva igrača u maskama sa paintball markerima na krovu kasarne" },
    specs: [
      { label: "Municija", value: "kuglice sa bojom, 17 mm" },
      { label: "Oružje", value: "marker na zrak" },
      { label: "Pogodak", value: "ostane fleka boje" },
      { label: "Osjećaj", value: "jači udarac, moguća modrica" },
      { label: "Za koga", value: "rođendani, prvi put, ekipa s posla" },
    ],
  },
  {
    sport: "airsoft",
    title: "Airsoft",
    line: "Plan, tišina, pa pogodak. Realne replike i igra na čast: pogođen si kad sam vikneš „Hit!“.",
    image: { src: "/media/nisan-rusevine.jpg", alt: "Igrač nišani iz ruševina kasarne" },
    specs: [
      { label: "Municija", value: "plastične BB kuglice, 6 mm" },
      { label: "Oružje", value: "replike pravih pušaka" },
      { label: "Pogodak", value: "igrač ga sam prijavi" },
      { label: "Osjećaj", value: "blaži, kao štipanje" },
      { label: "Za koga", value: "taktičari i Counter-Strike ekipa" },
    ],
  },
];

/** Scenariji sa njihovog posta od 4.4.2022. */
export const gameModes: { name: string; text: string }[] = [
  {
    name: "Deathmatch",
    text: "Dvije ekipe od 3 do 8 igrača, baze na istoj udaljenosti od centra. Pobjeđuje ekipa koja eliminiše sve protivnike.",
  },
  {
    name: "Centralna zastava",
    text: "Zastava je na sredini terena. Uzmi je i odnesi u protivničku bazu prije nego što to urade oni.",
  },
  {
    name: "Osvoji zastave",
    text: "Svaka ekipa čuva svoju zastavu i pokušava da ukrade tuđu. Pobjeđuje ko je prvi donese kući.",
  },
  {
    name: "Izdajnik",
    text: "Karte dijele uloge. U svakoj ekipi je jedan izdajnik kog niko ne zna. Cilj je srušiti protivničkog komandanta.",
  },
  {
    name: "Napad i odbrana",
    text: "Jedna ekipa brani zonu, druga je napada. Na pola igre zamjena uloga.",
  },
  {
    name: "Sam protiv svih",
    text: "Jedan igrač dobija prednost da se sakrije. Svi ostali ga love.",
  },
  {
    name: "Predsjednik",
    text: "Predsjednik nema oružje. Ekipa mora da ga sprovede od tačke A do tačke B, druga ekipa da ga zaustavi.",
  },
  {
    name: "Zombi",
    text: "Ko bude pogođen, postaje zombi i lovi svoje dojučerašnje saigrače. Igra traje dok ne ostane posljednji.",
  },
];

/** Oprema po igraču (postovi 2022. i 2025.). TODO: lista za airsoft. */
export const gear = [
  "Zaštitna maska",
  "Potkapa preko cijele glave",
  "Pancir",
  "Kombinezon",
  "Rukavice",
  "Marker ili airsoft puška",
];

export type Offer = {
  id: string;
  title: string;
  text: string;
  image: { src: string; alt: string };
  facts: { label: string; value: string }[];
};

export const offers: Offer[] = [
  {
    id: "rodjendani",
    title: "Rođendani",
    text: "Rođendan koji će svi prepričavati. Vi dovedete ekipu, mi spremimo teren, opremu i sudiju.",
    image: { src: "/media/ploca-ekipa.jpg", alt: "Ekipa u maskama i pancirima ispod betonske ploče" },
    facts: [
      { label: "Uzrast", value: "od TODO godina" },
      { label: "Oprema", value: "za sve goste" },
      { label: "Torta", value: "vaša" },
    ],
  },
  {
    id: "team-building",
    title: "Team building",
    text: "Okupi kolege i pucaj na šefa, legalno. Ekipa Pub Quiz Montenegro je došla u 16 ljudi i otišla sa osmijehom.",
    image: { src: "/media/krov-objekat.jpg", alt: "Ekipe prolaze pored betonskog objekta na krovu kasarne" },
    facts: [
      { label: "Grupe", value: "do TODO ljudi" },
      { label: "Igra", value: "paintball ili airsoft" },
      { label: "Termin", value: "po dogovoru" },
    ],
  },
  {
    id: "ekipa",
    title: "Ekipa",
    text: "Nije potreban povod. Skupi drugare, izaberi scenario i dođi.",
    image: { src: "/media/ekipa-maske.jpg", alt: "Ekipa u maskama i pancirima prije partije" },
    facts: [
      { label: "Minimum", value: "TODO igrača" },
      { label: "Trajanje", value: "oko TODO" },
      { label: "Kuglice", value: "dodatne na licu mjesta" },
    ],
  },
];

/** TODO: sve cijene od vlasnika. */
export const prices: { sport: Sport; items: { name: string; detail: string; price: string }[] }[] = [
  {
    sport: "paintball",
    items: [
      { name: "Osnovni paket", detail: "Oprema i TODO kuglica po igraču", price: "xx €" },
      { name: "Dodatne kuglice", detail: "TODO kom.", price: "xx €" },
      { name: "Rođendan", detail: "Po dogovoru", price: "xx €" },
    ],
  },
  {
    sport: "airsoft",
    items: [
      { name: "Osnovni paket", detail: "Oprema, puška i BB kuglice", price: "xx €" },
      { name: "Team building", detail: "Po osobi, grupe od TODO", price: "xx €" },
    ],
  },
];

export const freePlay = {
  title: "Skupi ekipu, igraš besplatno.",
  text: "Drugari dobijaju 20% popusta, a organizator igra bez plaćanja.",
};
