/** Izjava koja se "pali" riječ po riječ dok se skroluje (data-scrub-words u MotionStage). */
export function Statement() {
  return (
    <section aria-label="O terenu" className="mx-auto max-w-6xl px-5 py-28 md:py-40">
      <p
        data-scrub-words
        className="font-display text-4xl leading-[1.05] font-extrabold uppercase md:text-7xl"
      >
        Ovo nije igra iz fotelje. Ovo je stara kasarna, maska na licu i ekipa koja te čeka iza zida. Jedan teren,
        dvije igre, nula dosade.
      </p>
    </section>
  );
}
