/** Izjava koja se "pali" riječ po riječ dok se skroluje (data-scrub-words u MotionStage). */
export function Statement() {
  return (
    <section aria-label="O terenu" className="px-5 py-24 md:px-10 md:py-36 lg:px-14">
      <p
        data-scrub-words
        className="max-w-[60rem] text-statement font-medium tracking-[-0.015em]"
      >
        Napuštena kasarna kod Milenijuma: beton, grafiti, grede kao rovovi i ekipa koja te čeka iza zida. Ovdje se
        igra paintball i airsoft, a sve ostalo ostaje na parkingu.
      </p>
    </section>
  );
}
