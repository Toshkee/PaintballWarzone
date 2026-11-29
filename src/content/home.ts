// Sadržaj početne strane. Izvor: Instagram profili @paintball_warzone_pg i
// @airsoft_warzone_pg (pročitano 29.11.2026), vidi BRIEF.md.
// Sve označeno sa TODO potvrđuje vlasnik prije objave.

export type Sport = "paintball" | "airsoft";

/** Poređenje u sekciji "Paintball ili airsoft?". TODO: vlasnik potvrđuje uzrast i opremu za airsoft. */
export const comparison: { label: string; paintball: string; airsoft: string }[] = [
  {
    label: "Čime se puca",
    paintball: "Kuglice pune boje, 17 mm",
    airsoft: "Plastične BB kuglice, 6 mm",
  },
  {
    label: "Oružje",
    paintball: "Marker na zrak",
    airsoft: "Replike pravih pušaka",
  },
  {
    label: "Kako znaš da si pogođen",
    paintball: "Ostane fleka boje. Nema rasprave.",
    airsoft: "Sam vikneš „Hit!“ i izlaziš. Fair play.",
  },
  {
    label: "Kakav je pogodak",
    paintball: "Jači udarac, ponekad modrica",
    airsoft: "Blaži, kao štipanje",
  },
  {
    label: "Tempo igre",
    paintball: "Brz, glasan, šaren",
    airsoft: "Taktički, sporiji, realističan",
  },
  {
    label: "Najbolje za",
    paintball: "Rođendane, prvi put, ekipu s posla",
    airsoft: "Ljubitelje taktike i Counter-Strike igrače",
  },
];

export type QuizQuestion = {
  question: string;
  answers: { label: string; sport: Sport }[];
};

export const quiz: QuizQuestion[] = [
  {
    question: "Kad te pogode, želiš da…",
    answers: [
      { label: "se vidi. Boja ne laže.", sport: "paintball" },
      { label: "osjetiš što manje.", sport: "airsoft" },
    ],
  },
  {
    question: "Tvoja ekipa je više…",
    answers: [
      { label: "za haos i smijeh", sport: "paintball" },
      { label: "za plan i taktiku", sport: "airsoft" },
    ],
  },
  {
    question: "Oružje treba da izgleda…",
    answers: [
      { label: "svejedno, bitno da puca", sport: "paintball" },
      { label: "kao pravo", sport: "airsoft" },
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
  "Pancir",
  "Kombinezon",
  "Rukavice",
  "Potkapa preko cijele glave",
  "Marker ili airsoft puška",
];

export type Offer = { id: string; title: string; text: string; facts: { label: string; value: string }[] };

export const offers: Offer[] = [
  {
    id: "rodjendani",
    title: "Rođendani",
    text: "Rođendan koji će svi prepričavati. Vi dovedete ekipu, mi spremimo teren, opremu i sudiju.",
    facts: [
      { label: "Uzrast", value: "od TODO godina" },
      { label: "Oprema", value: "za sve goste" },
      { label: "Torta", value: "vaša. Boja je naša." },
    ],
  },
  {
    id: "team-building",
    title: "Team building",
    text: "Okupi kolege i pucaj na šefa, legalno. Ekipa Pub Quiz Montenegro je došla u 16 ljudi i otišla sa osmijehom.",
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
  title: "Igraj besplatno",
  text: "Organizuj ekipu: drugari dobijaju 20% popusta, a ti igraš potpuno besplatno.",
};
