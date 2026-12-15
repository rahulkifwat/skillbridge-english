"use client";

import { useEffect, useRef, useState } from "react";
import { ModuleShell, AudioNote } from "@/components/sample/ModuleShell";
import { TRAP_GROUPS, VOWEL_WORDS, buildMasterSequence } from "@/lib/sampleWorkbook";
import { CLIP_FILES, MASTER_KEY, hasClipFile, playClip, playSequence, speakEnglish } from "@/lib/sampleAudio";

// Module 01: voice-only master track (no video). Plays the file when one is supplied, otherwise the fallback voice.
export default function ModuleListening({ module }) {
  const [playing, setPlaying] = useState(false);
  const [source, setSource] = useState(null);
  const stopRef = useRef(null);

  useEffect(() => () => stopRef.current?.(), []);

  function toggle() {
    if (playing) {
      stopRef.current?.();
      stopRef.current = null;
      setPlaying(false);
      return;
    }
    if (hasClipFile(MASTER_KEY, CLIP_FILES)) {
      const result = playClip(MASTER_KEY, "");
      stopRef.current = result.stop;
      setSource(result.source);
      setPlaying(result.source === "file");
      return;
    }
    const stop = playSequence(buildMasterSequence(), {
      speak: (text) => speakEnglish(text),
      onDone: () => {
        stopRef.current = null;
        setPlaying(false);
      },
    });
    stopRef.current = stop;
    setSource("speech");
    setPlaying(true);
  }

  return (
    <ModuleShell
      id={module.id}
      n={module.n}
      minutes={module.minutes}
      title="Entrenamiento auditivo"
      instruction="Escucha el audio completo (sin video) para entrenar tu oído con los 10 sonidos vocales del video y las trampas más comunes de pronunciación del español al inglés."
    >
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        className="rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
      >
        {playing ? "■ Detener pista maestra" : "▶ Escuchar pista maestra de sonidos"}
      </button>
      <AudioNote source={source} />

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-base font-semibold text-ink">Parte A · Las 5 parejas de vocales</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {VOWEL_WORDS.map((word) => (
              <li key={word} className="rounded-full border border-slate-300 bg-white px-3 py-1 text-sm text-ink">{word}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-base font-semibold text-ink">Parte B · Trampas frecuentes (español → inglés)</h3>
          <ol className="mt-3 space-y-3">
            {TRAP_GROUPS.map((group) => (
              <li key={group.n} className="rounded-lg bg-slate-50 p-3 text-sm text-ink">
                <span className="font-semibold">{group.n}. {group.title}:</span>{" "}
                {group.words.map((entry, i) => (
                  <span key={entry.word}>
                    {i > 0 && " • "}
                    {entry.word}
                    {entry.wrong && <span className="text-slate-600"> (no &quot;{entry.wrong}&quot;)</span>}
                  </span>
                ))}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </ModuleShell>
  );
}
