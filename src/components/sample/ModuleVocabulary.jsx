"use client";

import { useEffect, useRef, useState } from "react";
import { GiBanana, GiCoffeeCup, GiGrapes, GiPineapple, GiPotato, GiShinyApple, GiSoccerBall, GiThumbUp } from "react-icons/gi";
import { ModuleShell, AudioNote } from "@/components/sample/ModuleShell";
import { VOCAB_CARDS } from "@/lib/sampleWorkbook";
import { playWords } from "@/lib/sampleAudio";

// Illustrations stand in for the photos the spec asks for. Replace them when the photos are supplied.
const ICONS = {
  apple: GiShinyApple,
  grapes: GiGrapes,
  potato: GiPotato,
  plantain: GiBanana,
  pineapple: GiPineapple,
  hot: GiCoffeeCup,
  sport: GiSoccerBall,
  "yes-yellow": GiThumbUp,
};

// Module 02: eight visual vocabulary cards. Clicking a card plays its English pronunciation.
export default function ModuleVocabulary({ module }) {
  const [active, setActive] = useState(null);
  const [source, setSource] = useState(null);
  const stopRef = useRef(null);

  useEffect(() => () => stopRef.current?.(), []);

  function play(card) {
    stopRef.current?.();
    const result = playWords(`vocab-${card.id}`, card.say, 1000);
    stopRef.current = result.stop;
    setSource(result.source);
    setActive(result.source === "unsupported" ? null : card.id);
  }

  return (
    <ModuleShell
      id={module.id}
      n={module.n}
      minutes={module.minutes}
      title="Vocabulario visual interactivo"
      instruction="Haz clic en cada fotografía para escuchar su pronunciación nativa y asociar directamente la imagen con el sonido (sin traducción literal)."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {VOCAB_CARDS.map((card) => {
          const Icon = ICONS[card.image];
          const isActive = active === card.id;
          return (
            <li key={card.id}>
              <button
                type="button"
                onClick={() => play(card)}
                aria-label={`Escuchar ${card.word}`}
                className={`flex h-full w-full flex-col items-center gap-3 rounded-2xl border-2 bg-white p-5 text-center transition hover:border-teal-600 ${
                  isActive ? "border-teal-600" : "border-slate-200"
                }`}
              >
                <Icon aria-hidden="true" className="h-16 w-16 text-teal-700" />
                <span className="text-lg font-bold text-ink">{card.word}</span>
                <span className="text-sm font-semibold text-blue-800">▶ Escuchar</span>
                <span className="text-sm leading-snug text-slate-700">{card.note}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <AudioNote source={source} />
      <p className="mt-4 text-xs text-slate-600">Ilustraciones temporales. Las fotografías reales se publicarán cuando estén disponibles.</p>
    </ModuleShell>
  );
}
