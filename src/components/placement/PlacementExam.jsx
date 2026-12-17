"use client";

import { useEffect, useRef, useState } from "react";
import SpeakingInterview from "@/components/placement/SpeakingInterview";
import {
  NEUTRAL_CLOSING,
  SECTION_01,
  SECTION_02,
  SECTION_03,
  SECTION_04,
  WRITING_TASKS,
  countWords,
  wordStatus,
} from "@/lib/placementExam";
import { isSpeechAvailable, speakAndWait, stopSpeech, wait } from "@/lib/placementSpeech";

const LETTERS = ["A", "B", "C"];
const PREVIEW_SECONDS = 60;
const PAUSE_BETWEEN_READINGS_MS = 15000;
const BTN = "rounded-lg px-5 py-3 text-sm font-semibold disabled:opacity-50";
const PRIMARY = `${BTN} bg-teal-600 text-white hover:bg-teal-700`;
const OUTLINE = `${BTN} border-2 border-teal-600 text-teal-800 hover:bg-teal-50`;

const STEPS = ["intro", "s1", "s2", "s3", "s4", "s5", "s6", "done"];
const STEP_LABEL = {
  s1: "Sección 01 · Gramática",
  s2: "Sección 02 · Vocabulario",
  s3: "Sección 03 · Lectura",
  s4: "Sección 04 · Comprensión auditiva",
  s5: "Sección 05 · Escritura",
  s6: "Sección 06 · Expresión oral (Alex)",
};

// Items are shown with their answer letters. The student never sees a score (Master spec, section 1).
function ItemList({ items, answers, setAnswer, pointsEach }) {
  return (
    <ol className="space-y-6">
      {items.map((q) => (
        <li key={q.n} className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-base font-semibold text-ink">
            {q.n}. {q.prompt} <span className="text-xs font-normal text-slate-500">({pointsEach} pt)</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-3" role="radiogroup" aria-label={`Pregunta ${q.n}`}>
            {q.options.map((option, index) => {
              const letter = LETTERS[index];
              const checked = answers[q.n] === letter;
              return (
                <label
                  key={letter}
                  className={`cursor-pointer rounded-lg border-2 px-4 py-2 text-base ${checked ? "border-teal-600 bg-teal-50" : "border-slate-200 bg-white"}`}
                >
                  <input
                    type="radio"
                    name={`q-${q.n}`}
                    value={letter}
                    checked={checked}
                    onChange={() => setAnswer(q.n, letter)}
                    className="mr-2"
                  />
                  {letter}) {option}
                </label>
              );
            })}
          </div>
        </li>
      ))}
    </ol>
  );
}

function McqPage({ section, title, answers, setAnswer, onContinue, children }) {
  const answered = section.items.filter((q) => answers[q.n]).length;
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold text-teal-800">{title}</p>
        <p className="mt-2 text-base text-slate-700">{section.instruction}</p>
      </div>
      {children}
      <ItemList items={section.items} answers={answers} setAnswer={setAnswer} pointsEach={section.pointsEach} />
      <div className="flex flex-wrap items-center gap-4">
        <button type="button" onClick={onContinue} className={PRIMARY}>Continuar / Continue</button>
        <p className="text-sm text-slate-500">{answered} de {section.items.length} respondidas / answered</p>
      </div>
    </div>
  );
}

// Section 04: one minute to read the questions, then each track is read twice with a 15-second pause.
// The audio text is never printed. Notes / Apuntes is the only text area on this screen.
function ListeningPanel({ scripts, notes, setNotes }) {
  const [secondsLeft, setSecondsLeft] = useState(PREVIEW_SECONDS);
  const [playing, setPlaying] = useState(null);
  const [played, setPlayed] = useState({});
  const [unavailable, setUnavailable] = useState(false);
  const runRef = useRef(0);

  useEffect(() => {
    if (secondsLeft <= 0) return undefined;
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  useEffect(() => {
    return () => {
      runRef.current += 1;
      stopSpeech();
    };
  }, []);

  async function playTrack(script) {
    if (!isSpeechAvailable()) {
      setUnavailable(true);
      return;
    }
    const run = ++runRef.current;
    setPlaying(script.id);
    await speakAndWait(script.text);
    if (runRef.current !== run) return;
    await wait(PAUSE_BETWEEN_READINGS_MS);
    if (runRef.current !== run) return;
    await speakAndWait(script.text);
    if (runRef.current !== run) return;
    setPlaying(null);
    setPlayed((p) => ({ ...p, [script.id]: true }));
  }

  const ready = secondsLeft <= 0;
  return (
    <div className="space-y-5 rounded-2xl border border-teal-200 bg-teal-50/40 p-5">
      <p className="text-sm text-slate-700">
        {ready
          ? "Ya puedes escuchar el audio. Cada audio se reproduce dos veces. / You can now play each recording. Each one plays twice."
          : `Lee las preguntas antes del audio: ${secondsLeft} s. / Read the questions before the audio: ${secondsLeft} s.`}
      </p>
      {unavailable && (
        <p role="alert" className="text-sm text-red-700">
          Tu navegador no puede reproducir voz. Avisa a tu evaluador. / Your browser cannot play speech. Tell your evaluator.
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        {scripts.map((script) => (
          <button
            key={script.id}
            type="button"
            onClick={() => playTrack(script)}
            disabled={!ready || playing !== null || played[script.id]}
            className={PRIMARY}
          >
            {played[script.id] ? `✓ ${script.title}` : `▶ ${script.title}`}
          </button>
        ))}
      </div>
      <label className="block text-sm font-semibold text-ink" htmlFor="listening-notes">Notes / Apuntes</label>
      <textarea
        id="listening-notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        rows={4}
        className="w-full rounded-lg border border-slate-300 bg-white p-3 text-base"
      />
    </div>
  );
}

function WritingPage({ writing, setWriting, onContinue }) {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold text-teal-800">Sección 05 · Escritura / Writing · 30 pts</p>
        <p className="mt-2 text-base text-slate-700">Escribe en inglés. Usa tanto inglés como puedas. / Write in English. Use as much English as you can.</p>
      </div>
      {["A", "B"].map((key) => {
        const task = WRITING_TASKS[key];
        const status = wordStatus(writing[key], task);
        const hint = {
          empty: "Escribe tu respuesta. / Write your answer.",
          short: `Faltan palabras (mínimo ${task.min}). / Add more words (minimum ${task.min}).`,
          long: `Máximo ${task.max} palabras. / Maximum ${task.max} words.`,
          ok: "Buen largo. / Good length.",
        }[status];
        return (
          <div key={key} className="space-y-3">
            <p className="text-base font-semibold text-ink">Tarea {key} · {task.min}–{task.max} palabras / words</p>
            <p className="text-base text-slate-700">{task.prompt}</p>
            <label className="sr-only" htmlFor={`writing-${key}`}>Tarea {key}</label>
            <textarea
              id={`writing-${key}`}
              value={writing[key]}
              onChange={(e) => setWriting(key, e.target.value)}
              rows={key === "A" ? 4 : 8}
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-base"
            />
            <p className="text-sm text-slate-600" aria-live="polite">
              {countWords(writing[key])} palabras / words · {hint}
            </p>
          </div>
        );
      })}
      <button type="button" onClick={onContinue} className={PRIMARY}>Continuar / Continue</button>
    </div>
  );
}

export default function PlacementExam() {
  const [step, setStep] = useState("intro");
  const [answers, setAnswers] = useState({});
  const [notes, setNotes] = useState("");
  const [writing, setWritingState] = useState({ A: "", B: "" });

  const setAnswer = (n, letter) => setAnswers((a) => ({ ...a, [n]: letter }));
  const setWriting = (key, value) => setWritingState((w) => ({ ...w, [key]: value }));
  const next = (current) => setStep(STEPS[STEPS.indexOf(current) + 1]);

  if (step === "intro") {
    return (
      <div className="space-y-6">
        <p className="text-base text-slate-700">
          Esta evaluación tiene seis secciones. Las secciones 01–04 son de opción múltiple. La 05 es escritura y la 06 es una entrevista oral con Alex. Responde lo que puedas. / This assessment has six sections. Sections 01–04 are multiple choice. Section 05 is writing, and Section 06 is an oral interview with Alex. Answer as much as you can.
        </p>
        <button type="button" onClick={() => next("intro")} className={PRIMARY}>Comenzar / Start</button>
      </div>
    );
  }

  if (step === "s1") {
    return (
      <McqPage section={SECTION_01} title={STEP_LABEL.s1} answers={answers} setAnswer={setAnswer} onContinue={() => next("s1")} />
    );
  }

  if (step === "s2") {
    return (
      <McqPage section={SECTION_02} title={STEP_LABEL.s2} answers={answers} setAnswer={setAnswer} onContinue={() => next("s2")} />
    );
  }

  if (step === "s3") {
    return (
      <McqPage section={SECTION_03} title={STEP_LABEL.s3} answers={answers} setAnswer={setAnswer} onContinue={() => next("s3")}>
        <div className="space-y-4">
          {SECTION_03.passages.map((passage) => (
            <div key={passage.id} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-700">{passage.title}</p>
              <p className="mt-2 text-base leading-relaxed text-ink">{passage.text}</p>
            </div>
          ))}
        </div>
      </McqPage>
    );
  }

  if (step === "s4") {
    return (
      <McqPage section={SECTION_04} title={STEP_LABEL.s4} answers={answers} setAnswer={setAnswer} onContinue={() => next("s4")}>
        <ListeningPanel scripts={SECTION_04.scripts} notes={notes} setNotes={setNotes} />
      </McqPage>
    );
  }

  if (step === "s5") {
    return (
      <WritingPage writing={writing} setWriting={setWriting} onContinue={() => next("s5")} />
    );
  }

  if (step === "s6") {
    return (
      <div className="space-y-6">
        <p className="text-sm font-semibold text-teal-800">{STEP_LABEL.s6} · 30 pts</p>
        <SpeakingInterview onDone={() => setStep("done")} />
      </div>
    );
  }

  // Neutral closing screen. The result is reviewed by a person; no unit or score is shown here.
  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
      <p className="text-lg text-ink">{NEUTRAL_CLOSING.en}</p>
      <p className="text-lg text-ink">{NEUTRAL_CLOSING.es}</p>
    </div>
  );
}
