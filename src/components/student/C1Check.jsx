"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { c1Content, c1Submit, PlacementApiError, uploadRecording } from "@/lib/placementApi";
import { countWords } from "@/lib/placementExam";
import { isSpeechAvailable, speakAndWait, stopSpeech } from "@/lib/placementSpeech";
import { RECORDING_ERRORS as ERRORS, recordingErrorKey } from "@/lib/sampleRecording";

const PANEL = "rounded-2xl border border-slate-200 bg-white p-5 space-y-4";
const BTN = "rounded-lg px-5 py-3 text-sm font-semibold disabled:opacity-50";
const PRIMARY = `${BTN} bg-teal-600 text-white hover:bg-teal-700`;
const OUTLINE = `${BTN} border-2 border-teal-600 text-teal-800 hover:bg-teal-50`;
const DANGER = `${BTN} bg-red-600 text-white hover:bg-red-700`;

const TASK_MINUTES = 6;
const FOLLOW_UP_MINUTES = 4;

function clock(seconds) {
  const m = Math.floor(seconds / 60);
  const s = String(seconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

// Advisory timer: shows the time the spec allows, never locks the screen.
function useCountdown(minutes, running) {
  const [left, setLeft] = useState(minutes * 60);
  useEffect(() => {
    if (!running || left <= 0) return undefined;
    const timer = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [running, left]);
  return left;
}

function errorText(caught, t) {
  if (caught instanceof PlacementApiError && caught.status === 429) return caught.message;
  if (caught instanceof PlacementApiError && caught.status === 400) return caught.message;
  return t("No pudimos guardar. Revisa tu conexión y vuelve a intentarlo.", "We could not save. Check your connection and try again.");
}

// Records one follow-up answer. The learner can record again before saving; saving uploads the file.
function FollowUp({ index, question, t, id, onSaved }) {
  const [state, setState] = useState("idle"); // idle | recording | recorded | saving | saved | error
  const [blob, setBlob] = useState(null);
  const [message, setMessage] = useState(null);
  const recorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);

  useEffect(() => {
    return () => {
      stopSpeech();
      if (recorderRef.current?.state === "recording") recorderRef.current.stop();
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  async function listen() {
    setMessage(null);
    if (!isSpeechAvailable()) {
      setMessage(ERRORS.unsupported);
      return;
    }
    await speakAndWait(question);
  }

  async function start() {
    setMessage(null);
    if (typeof MediaRecorder === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setMessage(ERRORS.unsupported);
      return;
    }
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (caught) {
      setMessage(ERRORS[recordingErrorKey(caught)]);
      return;
    }
    chunksRef.current = [];
    const recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) chunksRef.current.push(event.data);
    };
    recorder.onstop = () => {
      stream.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      setBlob(new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" }));
      setState("recorded");
    };
    streamRef.current = stream;
    recorderRef.current = recorder;
    recorder.start();
    setState("recording");
  }

  function stop() {
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
  }

  async function save() {
    if (!blob || blob.size === 0) {
      setMessage(t("La grabación está vacía. Grábala de nuevo.", "The recording is empty. Please record it again."));
      return;
    }
    setState("saving");
    setMessage(null);
    try {
      await uploadRecording({ id, token: null, part: "C1", turn: index + 1, blob, fileName: `C1-${index + 1}.webm` });
      setState("saved");
      onSaved(index);
    } catch (caught) {
      setState("recorded");
      setMessage(errorText(caught, t));
    }
  }

  return (
    <li className="space-y-3 rounded-xl border border-slate-200 p-4">
      <p className="text-sm font-semibold text-ink">{index + 1}. {question}</p>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={listen} disabled={state === "recording" || state === "saving"} className={OUTLINE}>
          ▶ {t("Escuchar pregunta", "Listen to the question")}
        </button>
        {state !== "recording" && state !== "saved" && (
          <button type="button" onClick={start} disabled={state === "saving"} className={DANGER}>
            ● {state === "recorded" ? t("Grabar de nuevo", "Record again") : t("Grabar respuesta", "Record answer")}
          </button>
        )}
        {state === "recording" && (
          <button type="button" onClick={stop} className={DANGER}>■ {t("Terminar", "Stop")}</button>
        )}
        {state === "recorded" && (
          <button type="button" onClick={save} className={PRIMARY}>{t("Guardar respuesta", "Save answer")}</button>
        )}
        {state === "saving" && <p role="status" className="text-sm text-slate-700">{t("Guardando…", "Saving…")}</p>}
        {state === "saved" && <p role="status" className="text-sm font-semibold text-emerald-800">✓ {t("Respuesta guardada", "Answer saved")}</p>}
      </div>
      {message && <p role="alert" className="text-sm text-red-700">{message}</p>}
    </li>
  );
}

export default function C1Check({ id, locale }) {
  const en = locale === "en";
  const t = (es, english) => (en ? english : es);

  const [content, setContent] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [writing, setWriting] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [savedFollowUps, setSavedFollowUps] = useState([]);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    c1Content(id)
      .then((data) => {
        if (!active) return;
        setContent(data);
        setSubmitted(Boolean(data.submitted));
        setLoadError(null);
      })
      .catch((caught) => {
        if (active) setLoadError(caught);
      });
    return () => {
      active = false;
    };
  }, [id, reloadKey]);

  const words = countWords(writing);
  const wordsMin = content?.wordsMin ?? 70;
  const wordsMax = content?.wordsMax ?? 100;
  const wordHint =
    words === 0
      ? t("Escribe tu respuesta.", "Write your answer.")
      : words < wordsMin
        ? t(`Faltan palabras (mínimo ${wordsMin}).`, `Add more words (minimum ${wordsMin}).`)
        : words > wordsMax
          ? t(`Máximo ${wordsMax} palabras.`, `Maximum ${wordsMax} words.`)
          : t("Buen largo.", "Good length.");
  const withinLimits = words >= wordsMin && words <= wordsMax;

  const taskClock = useCountdown(TASK_MINUTES, Boolean(content) && !submitted);
  const followClock = useCountdown(FOLLOW_UP_MINUTES, submitted);

  async function submit() {
    setSubmitting(true);
    setSubmitError(null);
    try {
      await c1Submit(id, writing);
      setSubmitted(true);
      setReloadKey((k) => k + 1);
    } catch (caught) {
      setSubmitError(errorText(caught, t));
    } finally {
      setSubmitting(false);
    }
  }

  if (loadError) {
    const status = loadError instanceof PlacementApiError ? loadError.status : 0;
    const message =
      status === 401
        ? t("Inicia sesión para continuar tu evaluación.", "Sign in to continue your assessment.")
        : status === 403
          ? t("Esta prueba avanzada todavía no está abierta para tu cuenta.", "The advanced check is not open for your account yet.")
          : status === 404
            ? t("No encontramos esta evaluación.", "We could not find this assessment.")
            : t("No pudimos cargar la prueba. Intenta de nuevo.", "We could not load the check. Please try again.");
    return (
      <div role="alert" className="space-y-4 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-900">
        <p>{message}</p>
        <div className="flex flex-wrap gap-3">
          {status !== 0 && status !== 401 && (
            <Link href="/mi-espacio/evaluacion" className="font-semibold underline">{t("Volver a mis evaluaciones", "Back to my assessments")}</Link>
          )}
          {status === 401 && <Link href="/mi-espacio/evaluacion" className="font-semibold underline">{t("Iniciar sesión", "Sign in")}</Link>}
          {status === 0 && <button type="button" onClick={() => setReloadKey((k) => k + 1)} className="font-semibold underline">{t("Reintentar", "Retry")}</button>}
        </div>
      </div>
    );
  }

  if (!content) return <p className="text-sm text-slate-600">{t("Cargando…", "Loading…")}</p>;

  return (
    <div className="space-y-8">
      <section className={PANEL} aria-labelledby="c1-task">
        <h2 id="c1-task" className="text-lg font-semibold text-ink">{t("Prueba avanzada · Escritura", "Advanced check · Writing")}</h2>
        <p className="text-base text-slate-700">{content.task}</p>
        <div className="space-y-3">
          {content.notes.map((note) => (
            <div key={note.id} className="rounded-lg bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-700">{note.label}</p>
              <p className="mt-1 text-base text-ink">{note.text}</p>
            </div>
          ))}
        </div>
        {!submitted && (
          <>
            <p className="text-sm text-slate-600" aria-live="polite">
              {t("Tiempo sugerido", "Suggested time")}: {clock(taskClock)} · {t(`${wordsMin}–${wordsMax} palabras`, `${wordsMin}–${wordsMax} words`)}
            </p>
            <label htmlFor="c1-writing" className="block text-sm font-semibold text-ink">{t("Tu respuesta", "Your answer")}</label>
            <textarea
              id="c1-writing"
              value={writing}
              onChange={(e) => setWriting(e.target.value)}
              rows={8}
              disabled={submitting}
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-base"
            />
            <p className={`text-sm ${withinLimits ? "text-emerald-800" : "text-slate-600"}`} aria-live="polite">
              {words} {t("palabras", "words")} · {wordHint}
            </p>
            <button type="button" onClick={submit} disabled={!withinLimits || submitting} className={PRIMARY}>
              {submitting ? t("Enviando…", "Sending…") : t("Enviar respuesta", "Submit answer")}
            </button>
            {submitError && <p role="alert" className="text-sm text-red-700">{submitError}</p>}
          </>
        )}
        {submitted && (
          <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm font-semibold text-emerald-900">
            ✓ {t("Respuesta escrita enviada.", "Written answer submitted.")}
          </p>
        )}
      </section>

      {submitted && (
        <section className={PANEL} aria-labelledby="c1-follow">
          <h2 id="c1-follow" className="text-lg font-semibold text-ink">{t("Preguntas orales de Alex", "Alex's spoken follow-ups")}</h2>
          <p className="text-sm text-slate-600" aria-live="polite">
            {t("Tiempo sugerido", "Suggested time")}: {clock(followClock)} · {savedFollowUps.length}/{content.followUps.length} {t("guardadas", "saved")}
          </p>
          <ol className="space-y-4">
            {content.followUps.map((question, index) => (
              <FollowUp
                key={question}
                index={index}
                question={question}
                t={t}
                id={id}
                onSaved={(i) => setSavedFollowUps((list) => (list.includes(i) ? list : [...list, i]))}
              />
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}
