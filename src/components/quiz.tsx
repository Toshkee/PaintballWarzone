"use client";

import { useState } from "react";
import { quiz, type Sport } from "@/content/home";
import { site } from "@/content/site";

const verdict: Record<Sport, { title: string; text: string; color: string }> = {
  paintball: {
    title: "Paintball",
    text: "Tebi treba boja. Brza igra, puno smijeha i dokaz na kombinezonu.",
    color: "text-paint-lime",
  },
  airsoft: {
    title: "Airsoft",
    text: "Ti si taktičar. Realne replike, plan i igra na čast.",
    color: "text-sand",
  },
};

export function Quiz() {
  const [answers, setAnswers] = useState<Sport[]>([]);
  const step = answers.length;
  const done = step === quiz.length;

  const paintball = answers.filter((a) => a === "paintball").length;
  const result: Sport = paintball * 2 > quiz.length ? "paintball" : "airsoft";

  return (
    <aside data-reveal aria-labelledby="quiz-title" className="self-start border-2 border-bone/20 p-6 md:p-8">
      <h3 id="quiz-title" className="font-display text-2xl font-extrabold uppercase">
        Koji je za tebe?
      </h3>
      <p className="mt-1 text-sm text-bone-dim">Tri pitanja, deset sekundi.</p>

      <div aria-live="polite" className="mt-6">
        {!done ? (
          <fieldset key={step}>
            <legend className="font-display text-sm font-semibold tracking-wider text-bone-dim uppercase">
              Pitanje {step + 1} od {quiz.length}
            </legend>
            <p className="mt-2 text-xl font-semibold">{quiz[step].question}</p>
            <div className="mt-5 grid gap-3">
              {quiz[step].answers.map((answer) => (
                <button
                  key={answer.label}
                  type="button"
                  onClick={() => setAnswers([...answers, answer.sport])}
                  className="border border-bone/25 px-4 py-3 text-left transition-colors hover:border-paint-lime hover:text-paint-lime focus-visible:border-paint-lime"
                >
                  {answer.label}
                </button>
              ))}
            </div>
          </fieldset>
        ) : (
          <div>
            <p className="font-display text-sm font-semibold tracking-wider text-bone-dim uppercase">Tvoj izbor</p>
            <p className={`mt-1 font-display text-5xl font-extrabold uppercase ${verdict[result].color}`}>
              {verdict[result].title}
            </p>
            <p className="mt-3">{verdict[result].text}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={site.phone.viber}
                className="bg-paint-lime px-4 py-2 font-display font-bold tracking-wider text-night uppercase hover:bg-bone"
              >
                Rezerviši
              </a>
              <button
                type="button"
                onClick={() => setAnswers([])}
                className="px-2 py-2 font-display font-semibold tracking-wider text-bone-dim uppercase underline-offset-4 hover:text-bone hover:underline"
              >
                Ponovo
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
