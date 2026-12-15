"use client";

import { useEffect, useRef, useState } from "react";
import { ModuleShell, AudioNote } from "@/components/sample/ModuleShell";
import { DICTATION_ITEMS, checkDictationItem, scoreDictation } from "@/lib/sampleWorkbook";
import { PAUSE_BETWEEN_WORDS_MS } from "@/lib/sampleWorkbook";
import { playTwice } from "@/lib/sampleAudio";

// Module 03: voice-only dictation. Each word is said twice, without spelling it out.
export default function ModuleDictation({ module }) {
  const [answers, setAnswers] = useState(() => DICTATION_ITEMS.map(() => ({ vowel: "", word: "" })));
  const [checked, setChecked] = useState(false);
  const [source, setSource] = useState(null);
  const stopRef = useRef(null);

  useEffect(() => () => stopRef.current?.(), []);

  function update(index, field, value) {
    setAnswers((current) => current.map((answer, i) => (i === index ? { ...answer, [field]: value } : answer)));
    setChecked(false);
  }

  function play(item) {
    stopRef.current?.();
    const result = playTwice(`dictation-${item.n}`, item.clip, PAUSE_BETWEEN_WORDS_MS);
    stopRef.current = result.stop;
    setSource(result.source);
  }

  const score = scoreDictation(DICTATION_ITEMS, answers);

  return (
    <ModuleShell
      id={module.id}
      n={module.n}
      minutes={module.minutes}
      title="Escucha y escribe"
      instruction="Haz clic en cada botón de audio (solo voz, sin video). Cada palabra se pronuncia dos veces sin deletrearla. Escribe la vocal que falta y la palabra completa."
    >
      <ol className="space-y-5">
        {DICTATION_ITEMS.map((item, index) => {
          const result = checked ? checkDictationItem(item, answers[index]) : null;
          const tone = result ? (result.ok ? "border-green-600 bg-green-50" : "border-red-600 bg-red-50") : "border-slate-200";
          return (
            <li key={item.n} className={`rounded-xl border-2 p-4 ${tone}`}>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => play(item)}
                  aria-label={`Escuchar audio ${item.n}`}
                  className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  ▶ Escuchar audio {item.n}
                </button>
                <p className="font-mono text-lg tracking-widest text-ink">
                  {item.before} [ _ ] {item.after.split("").join(" ")}
                </p>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-ink">
                  Vocal que falta
                  <input
                    type="text"
                    maxLength={1}
                    value={answers[index].vowel}
                    onChange={(event) => update(index, "vowel", event.target.value)}
                    aria-invalid={result ? !result.vowelOk : undefined}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base uppercase"
                  />
                </label>
                <label className="block text-sm font-semibold text-ink">
                  Palabra completa
                  <input
                    type="text"
                    value={answers[index].word}
                    onChange={(event) => update(index, "word", event.target.value)}
                    aria-invalid={result ? !result.wordOk : undefined}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base uppercase"
                  />
                </label>
              </div>
              {result && !result.ok && (
                <p className="mt-3 text-sm font-semibold text-red-800">Respuesta correcta: {item.vowel} • {item.word}</p>
              )}
            </li>
          );
        })}
      </ol>
      <AudioNote source={source} />

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => setChecked(true)}
          className="rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700"
        >
          Verificar mis respuestas
        </button>
        {checked && (
          <p role="status" className="text-base font-bold text-ink">
            {score.correct} de {score.total}
          </p>
        )}
      </div>
    </ModuleShell>
  );
}
