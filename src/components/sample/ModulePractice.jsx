"use client";

import { useEffect, useRef, useState } from "react";
import { ModuleShell, AudioNote } from "@/components/sample/ModuleShell";
import RecordRow from "@/components/sample/RecordRow";
import { RECORD_ROWS, SOUND_ROUNDS, checkSoundRound } from "@/lib/sampleWorkbook";
import { playClip } from "@/lib/sampleAudio";

// Module 04: part A is sound matching with instant feedback; part B is recording practice.
export default function ModulePractice({ module }) {
  return (
    <ModuleShell
      id={module.id}
      n={module.n}
      minutes={module.minutes}
      title="Encuentra el mismo sonido y graba tu voz"
      instruction="Compara el sonido de la vocal principal y selecciona la palabra que tiene exactamente el mismo sonido."
    >
      <SoundMatching />

      <div className="mt-10 border-t border-slate-200 pt-8">
        <h3 className="text-lg font-bold text-ink">B. Graba tu voz y compara</h3>
        <p className="mt-2 text-base italic leading-relaxed text-slate-700">
          “Graba las cinco parejas del video en voz alta. Escucha tu grabación y compárala con la pronunciación modelo de Maya.”
        </p>
        <ul className="mt-6 space-y-4">
          {RECORD_ROWS.map((row) => (
            <RecordRow key={row.id} row={row} />
          ))}
        </ul>
      </div>
    </ModuleShell>
  );
}

// Part A: two rounds. Each option can be heard; choosing one shows instant green or red feedback.
function SoundMatching() {
  const [choices, setChoices] = useState({});
  const [source, setSource] = useState(null);
  const stopRef = useRef(null);

  useEffect(() => () => stopRef.current?.(), []);

  function listen(round, option) {
    stopRef.current?.();
    const result = playClip(`round-${round.n}-${option.value}`, option.word);
    stopRef.current = result.stop;
    setSource(result.source);
  }

  return (
    <div>
      <h3 className="text-lg font-bold text-ink">A. Encuentra el mismo sonido</h3>
      <div className="mt-4 space-y-6">
        {SOUND_ROUNDS.map((round) => {
          const choice = choices[round.n];
          const answered = choice !== undefined;
          const correct = answered && checkSoundRound(round, choice);
          return (
            <div key={round.n} className="rounded-xl bg-slate-50 p-4">
              <p className="text-base text-ink">
                <span className="font-semibold">Ronda {round.n}. </span>
                {round.prompt.map((part, i) => (part.bold ? <strong key={i}>{part.text}</strong> : <span key={i}>{part.text}</span>))}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {round.options.map((option) => {
                  const selected = choice === option.value;
                  const tone = !answered
                    ? "border-slate-300 bg-white hover:bg-slate-100"
                    : option.value === round.correct
                      ? "border-green-600 bg-green-100"
                      : selected
                        ? "border-red-600 bg-red-100"
                        : "border-slate-300 bg-white opacity-60";
                  return (
                    <div key={option.value} className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={answered}
                        onClick={() => setChoices((current) => ({ ...current, [round.n]: option.value }))}
                        className={`rounded-lg border-2 px-4 py-3 text-base font-semibold text-ink disabled:cursor-default ${tone}`}
                      >
                        {option.label}
                      </button>
                      <button
                        type="button"
                        onClick={() => listen(round, option)}
                        aria-label={`Escuchar ${option.word}`}
                        className="rounded-lg px-2 py-2 text-sm font-semibold text-blue-800 underline"
                      >
                        ▶
                      </button>
                    </div>
                  );
                })}
              </div>
              {answered && (
                <p role="status" className={`mt-3 text-sm font-semibold ${correct ? "text-green-800" : "text-red-800"}`}>
                  {correct ? "¡Correcto!" : `Incorrecto. La respuesta correcta es ${round.correctLabel}.`}
                </p>
              )}
            </div>
          );
        })}
      </div>
      <AudioNote source={source} />
    </div>
  );
}
