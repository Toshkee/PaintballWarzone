// Kadrovi iz njihovog reela (april 2023, kasarna), izvučeni u scripts/video.sh.
// TODO: kad vlasnik pošalje originalne fotografije, zamijeniti ove.
const shots = [
  { src: "/media/oprema.jpg", alt: "Maske, panciri i kombinezoni poredani na betonu prije igre", caption: "Oprema čeka ekipu", speed: 0.4 },
  { src: "/media/maske-krov.jpg", alt: "Dva igrača u maskama sa markerima na krovu kasarne", caption: "Na krovu", speed: -0.3 },
  { src: "/media/pod-plocom.jpg", alt: "Ekipa u maskama i kombinezonima ispod betonske ploče", caption: "Pod pločom", speed: 0.5 },
  { src: "/media/teren-krov.jpg", alt: "Pogled odozgo na teren: betonske grede i ekipe na krovu", caption: "Teren odozgo", speed: -0.2 },
  { src: "/media/rusevine.jpg", alt: "Igrač se kreće kroz ruševine kasarne", caption: "Kroz ruševine", speed: 0.35 },
];

export function Gallery() {
  return (
    <section aria-labelledby="galerija-title" className="overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <h2 id="galerija-title" data-rise className="font-display text-5xl font-extrabold uppercase md:text-7xl">
          Sa terena
        </h2>
      </div>
      <ul className="mx-auto mt-14 grid max-w-[96rem] grid-cols-2 gap-3 px-3 md:grid-cols-5 md:gap-4 md:px-5">
        {shots.map((shot, i) => (
          <li key={shot.src} data-speed={shot.speed} className={i === 4 ? "hidden md:block" : undefined}>
            <figure>
              <div className="overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={720}
                  height={1280}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[9/14] w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                />
              </div>
              <figcaption className="mt-3 text-sm text-bone-dim">{shot.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
