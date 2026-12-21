"use client";

import { useEffect, useRef, useState } from "react";
import { speakAndWait, stopSpeech, wait } from "@/lib/placementSpeech";

const OUTLINE = "rounded-lg border border-teal-700 px-4 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-50 disabled:opacity-50";

// A short practice inside a teacher card. The text of a listening or dictation stays hidden until the student
// asks for it.
export default function TeacherPractice({ practice, t }) {
  const [playing, setPlaying] = useState(false);
  const [shown, setShown] = useState(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      stopSpeech();
    };
  }, []);

  const { kind, say, say2, prompt, answer } = practice;
  const instruction = {
    repeat: t("Escucha y repite en voz alta.", "Listen and repeat aloud."),
    listen: t("Escucha dos veces sin leer y responde la pregunta.", "Listen twice without reading, then answer the question."),
    read: t("Lee en voz alta y traduce al español.", "Read aloud and translate into Spanish."),
    dictation: t("Escucha y escribe lo que oyes.", "Listen and write what you hear."),
    translate: t("Traduce al inglés.", "Translate into English."),
  }[kind];

  async function play() {
    setPlaying(true);
    await speakAndWait(say);
    if (say2 && mounted.current) {
      await wait(2000);
      if (mounted.current) await speakAndWait(say2);
    }
    if (mounted.current) setPlaying(false);
  }

  return (
    <div className="mt-4 space-y-3 rounded-lg bg-slate-50 p-4">
      <p className="text-sm text-slate-700">{instruction}</p>
      {(kind === "repeat" || kind === "read") && <p lang="en" className="text-base font-semibold text-ink">{say}</p>}
      {kind === "translate" && <p lang="es" className="text-base font-semibold text-ink">{prompt}</p>}
      <div className="flex flex-wrap gap-2">
        {say && (
          <button type="button" onClick={play} disabled={playing} className={OUTLINE}>
            ▶ {say2 ? t("Escuchar dos veces", "Listen twice") : t("Escuchar", "Listen")}
          </button>
        )}
        {answer && (
          <button type="button" onClick={() => setShown((value) => !value)} aria-expanded={shown} className={OUTLINE}>
            {shown ? t("Ocultar respuesta", "Hide answer") : t("Ver respuesta", "Show answer")}
          </button>
        )}
      </div>
      {shown && (
        <p className="text-base text-ink">
          {answer}
          {kind === "listen" && <span className="block text-sm text-slate-600">“{say}”</span>}
        </p>
      )}
    </div>
  );
}
