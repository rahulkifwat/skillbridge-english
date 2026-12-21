"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import SpeakingInterview from "@/components/placement/SpeakingInterview";
import { isValidEmail } from "@/lib/api";
import { attemptStatus, createAttempt, finalizeAttempt, PlacementApiError, uploadRecording } from "@/lib/placementApi";
import { clearSession, readSession, writeSession } from "@/lib/placementSession";
import Link from "next/link";
import { assessmentPaymentLink } from "@/lib/academy";
import { normalizeWhatsapp } from "@/lib/whatsapp";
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

function WritingPage({ writing, setWriting, onContinue, busy, error }) {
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
      <button type="button" onClick={onContinue} disabled={busy} className={PRIMARY}>
        {busy ? "Preparando la entrevista… / Preparing the interview…" : "Continuar / Continue"}
      </button>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    </div>
  );
}

// Messages are bilingual and never show the server's internal error text to the learner.
const SEND_FAILED =
  "No pudimos completar el envío. Revisa tu conexión y vuelve a intentarlo. / We could not complete the submission. Check your connection and try again.";
const SESSION_EXPIRED =
  "Tu sesión de evaluación ya no es válida. Tus respuestas se conservan; continúa para iniciar la expresión oral de nuevo. / Your assessment session is no longer valid. Your answers are kept; continue to start the speaking section again.";

const noopSubscribe = () => () => {};
const onClient = () => true;
const onServer = () => false;

function isSessionError(caught) {
  return caught instanceof PlacementApiError && (caught.status === 401 || caught.status === 404);
}

// Rate-limit messages come from the server in both languages, so they are safe to show as they are.
function errorMessage(caught) {
  if (caught instanceof PlacementApiError && caught.status === 429) return caught.message;
  return SEND_FAILED;
}

// Restores the saved draft. Runs on the client only, after hydration (see the hydration gate below).
function initialDraft() {
  const saved = readSession();
  // A draft from before the WhatsApp field goes back to the first step, with its answers kept.
  const complete = saved?.attempt || normalizeWhatsapp(saved?.intake?.whatsapp);
  return {
    step: complete ? saved.step ?? "intro" : "intro",
    intake: { name: "", email: "", whatsapp: "", ...saved?.intake },
    answers: saved?.answers ?? {},
    notes: saved?.notes ?? "",
    writing: saved?.writing ?? { A: "", B: "" },
    attempt: saved?.attempt ?? null,
  };
}

// fee: the academy's approved text about the COP 50,000 fee, { es, en }.
export default function PlacementExam({ fee }) {
  // false during server render and hydration, true afterwards. Storage is read only after that, so the
  // markup matches the server's and a refresh does not cause a hydration mismatch.
  const hydrated = useSyncExternalStore(noopSubscribe, onClient, onServer);
  const [draft] = useState(initialDraft);

  const [step, setStep] = useState(draft.step);
  const [intake, setIntake] = useState(draft.intake);
  const [intakeError, setIntakeError] = useState(null);
  const [answers, setAnswers] = useState(draft.answers);
  const [notes, setNotes] = useState(draft.notes);
  const [writing, setWritingState] = useState(draft.writing);
  const [attempt, setAttempt] = useState(draft.attempt); // { id, token }. Kept in sessionStorage for this tab only.
  const [savedTurns, setSavedTurns] = useState([]);
  const [restoringSpeaking, setRestoringSpeaking] = useState(draft.step === "s6" && Boolean(draft.attempt));
  const [speakingLog, setSpeakingLog] = useState([]);
  const [submitState, setSubmitState] = useState("idle"); // idle | starting | sending | error
  const [submitMessage, setSubmitMessage] = useState(null);
  const [notice, setNotice] = useState(null);

  const setAnswer = (n, letter) => setAnswers((a) => ({ ...a, [n]: letter }));
  const setWriting = (key, value) => setWritingState((w) => ({ ...w, [key]: value }));
  const next = (current) => setStep(STEPS[STEPS.indexOf(current) + 1]);

  // Keep the draft in sessionStorage. Only the whitelisted fields are written (see placementSession.js).
  useEffect(() => {
    if (!hydrated) return;
    if (step === "done") {
      clearSession();
      return;
    }
    writeSession({ step, intake, answers, notes, writing, attempt });
  }, [hydrated, step, intake, answers, notes, writing, attempt]);

  // After a refresh in Section 06: learn which turns the server already holds. Invalid or expired attempts
  // are dropped, and the learner returns to Section 05 with their answers kept.
  useEffect(() => {
    if (!hydrated || step !== "s6" || !attempt) return undefined;
    let active = true;
    attemptStatus(attempt.id, attempt.token)
      .then((data) => {
        if (!active) return;
        if (data.status === "complete") {
          setStep("done");
          return;
        }
        setSavedTurns((data.uploaded || []).map((u) => `${u.part}${u.turn}`));
        setRestoringSpeaking(false);
      })
      .catch((caught) => {
        if (!active) return;
        if (isSessionError(caught)) {
          setAttempt(null);
          setStep("s5");
          setNotice(SESSION_EXPIRED);
        } else {
          setSubmitMessage(SEND_FAILED);
        }
        setRestoringSpeaking(false);
      });
    return () => {
      active = false;
    };
  }, [hydrated, step, attempt]);

  function startExam() {
    if (intake.name.trim().length < 2) {
      setIntakeError("Escribe tu nombre completo. / Enter your full name.");
      return;
    }
    if (!isValidEmail(intake.email)) {
      setIntakeError("Escribe un correo válido. / Enter a valid email address.");
      return;
    }
    if (!normalizeWhatsapp(intake.whatsapp)) {
      setIntakeError("Escribe un número de WhatsApp válido. Si no es de Colombia, empieza con + y el código del país. / Enter a valid WhatsApp number. If it is not from Colombia, start with + and the country code.");
      return;
    }
    setIntakeError(null);
    next("intro");
  }

  // Creates the attempt on the server before the speaking section. The server grades 01–04 at this point.
  // Recordings can only be uploaded to an attempt that exists, so this must succeed first.
  async function beginSpeaking() {
    setSubmitState("starting");
    setSubmitMessage(null);
    setNotice(null);
    try {
      const created = await createAttempt({
        answers,
        writing,
        notes,
        name: intake.name.trim(),
        email: intake.email.trim(),
        whatsapp: intake.whatsapp.trim(),
        locale: "es",
      });
      setSavedTurns([]);
      setRestoringSpeaking(false);
      setAttempt({ id: created.id, token: created.token });
      setSubmitState("idle");
      setStep("s6");
    } catch (caught) {
      setSubmitState("error");
      setSubmitMessage(errorMessage(caught));
    }
  }

  // Uploads one answer. The turn is marked saved only after the server confirms it.
  async function saveClip(clip) {
    await uploadRecording({ id: attempt.id, token: attempt.token, ...clip });
    setSavedTurns((turns) => [...turns, `${clip.part}${clip.turn}`]);
  }

  // Closes the attempt once every answered turn has its recording. The server rejects it if one is missing.
  async function finishSpeaking(log) {
    setSpeakingLog(log);
    setSubmitState("sending");
    setSubmitMessage(null);
    try {
      await finalizeAttempt(attempt.id, attempt.token, log);
      clearSession();
      setSubmitState("idle");
      setStep("done");
    } catch (caught) {
      setSubmitState("error");
      setSubmitMessage(isSessionError(caught) ? SESSION_EXPIRED : errorMessage(caught));
    }
  }

  // Wait for the browser to be ready before rendering anything that depends on the saved draft.
  if (!hydrated) {
    return <p className="text-sm text-slate-600">Cargando… / Loading…</p>;
  }

  if (step === "intro") {
    return (
      <form
        className="space-y-6"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          startExam();
        }}
      >
        <p className="text-base text-slate-700">
          Esta evaluación tiene seis secciones. Las secciones 01–04 son de opción múltiple. La 05 es escritura y la 06 es una entrevista oral con Alex. Responde lo que puedas. / This assessment has six sections. Sections 01–04 are multiple choice. Section 05 is writing, and Section 06 is an oral interview with Alex. Answer as much as you can.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-1">
            <span className="text-sm font-semibold text-ink">Nombre completo / Full name</span>
            <input
              type="text"
              autoComplete="name"
              value={intake.name}
              onChange={(e) => setIntake((i) => ({ ...i, name: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-base"
              required
            />
          </label>
          <label className="block space-y-1">
            <span className="text-sm font-semibold text-ink">Correo electrónico / Email</span>
            <input
              type="email"
              autoComplete="email"
              value={intake.email}
              onChange={(e) => setIntake((i) => ({ ...i, email: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-base"
              required
            />
          </label>
          <label className="block space-y-1">
            <span className="text-sm font-semibold text-ink">WhatsApp</span>
            <input
              type="tel"
              autoComplete="tel"
              placeholder="300 123 4567"
              value={intake.whatsapp}
              onChange={(e) => setIntake((i) => ({ ...i, whatsapp: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-base"
              required
            />
          </label>
        </div>
        <p className="text-sm text-slate-600">
          Usaremos tus datos para contactarte sobre tu evaluación. / We will use your details to contact you about your assessment.{" "}
          <Link href="/privacidad" target="_blank" className="font-semibold text-teal-800 underline">Privacidad / Privacy</Link>
        </p>
        {intakeError && <p role="alert" className="text-sm text-red-700">{intakeError}</p>}
        <button type="submit" className={PRIMARY}>Comenzar / Start</button>
      </form>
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
      <WritingPage
        writing={writing}
        setWriting={setWriting}
        onContinue={beginSpeaking}
        busy={submitState === "starting"}
        error={submitState === "error" ? submitMessage : notice}
      />
    );
  }

  if (step === "s6") {
    if (restoringSpeaking) {
      return <p className="text-sm text-slate-600">Recuperando tu sesión… / Restoring your session…</p>;
    }
    return (
      <div className="space-y-6">
        <p className="text-sm font-semibold text-teal-800">{STEP_LABEL.s6} · 30 pts</p>
        <SpeakingInterview
          savedTurns={savedTurns}
          onSaveClip={saveClip}
          onDone={finishSpeaking}
        />
        {submitState === "sending" && (
          <p role="status" className="text-sm text-slate-700">Enviando tu evaluación… / Sending your assessment…</p>
        )}
        {submitState === "error" && (
          <div className="space-y-3">
            <p role="alert" className="text-sm text-red-700">{submitMessage}</p>
            {submitMessage !== SESSION_EXPIRED && (
              <button type="button" onClick={() => finishSpeaking(speakingLog)} className={PRIMARY}>
                Reintentar / Try again
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  // Neutral closing screen. The result is reviewed by a person; no unit or score is shown here.
  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
      <p className="text-lg text-ink">{NEUTRAL_CLOSING.en}</p>
      <p className="text-lg text-ink">{NEUTRAL_CLOSING.es}</p>
      <div className="space-y-3 border-t border-slate-200 pt-4 text-base text-slate-700">
        <h2 className="font-semibold text-ink">Costo de la evaluación / Assessment fee</h2>
        <p lang="es">{fee.es}</p>
        <p lang="en">{fee.en}</p>
        {attempt && (
          <a href={assessmentPaymentLink({ name: intake.name.trim(), id: attempt.id })} target="_blank" rel="noopener noreferrer" className={`inline-block ${PRIMARY}`}>
            Pagar por WhatsApp / Pay via WhatsApp
          </a>
        )}
      </div>
    </div>
  );
}
