"use client";

import { useEffect, useRef, useState } from "react";
import { RECORDING_ERRORS as ERRORS, recordingErrorKey } from "@/lib/sampleRecording";
import { SPEAKING_PARTS } from "@/lib/placementExam";
import { speakAndWait, stopSpeech } from "@/lib/placementSpeech";

const BTN = "rounded-lg px-5 py-3 text-sm font-semibold disabled:opacity-50";
const PRIMARY = `${BTN} bg-teal-600 text-white hover:bg-teal-700`;
const OUTLINE = `${BTN} border-2 border-teal-600 text-teal-800 hover:bg-teal-50`;
const DANGER = `${BTN} bg-red-600 text-white hover:bg-red-700`;

// Maximum answer length per part, from the Interactive Placement spec (Task 06-A 2:00, 06-B and 06-C 3:00).
const MAX_RECORD_SECONDS = [120, 180, 180];

// Section 06, "Alex". Alex's turns are spoken with the browser voice. The learner answers into MediaRecorder.
// Each answer is uploaded (onSaveClip) before the learner can move on. If the upload fails, the learner stays on
// the same turn with the recording kept, and can retry. Branches are recorded by the evaluator, not here.
// The standard path is used for every learner.
// savedTurns: turns the server already holds (after a refresh). Those turns can be passed without re-recording.
export default function SpeakingInterview({ onDone, onSaveClip, savedTurns = [] }) {
  const [partIndex, setPartIndex] = useState(0);
  const [turnIndex, setTurnIndex] = useState(0);
  const [phase, setPhase] = useState("micCheck"); // micCheck | alex | ready | recording | recorded
  const [micMessage, setMicMessage] = useState(null);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [log, setLog] = useState([]); // { part, turn, skipped, repeated }
  const [repeats, setRepeats] = useState(0);
  const [clip, setClip] = useState(null);
  const recorderRef = useRef(null);
  const streamRef = useRef(null);
  const clipRef = useRef(null);
  const blobRef = useRef(null);
  const runRef = useRef(0);
  const capRef = useRef(null);

  const part = SPEAKING_PARTS[partIndex];
  const turnText = part?.turns[turnIndex];
  const alreadySaved = part ? new Set(savedTurns).has(`${part.id}${turnIndex + 1}`) : false;

  useEffect(() => {
    return () => {
      runRef.current += 1;
      stopSpeech();
      clearTimeout(capRef.current);
      if (recorderRef.current?.state === "recording") recorderRef.current.stop();
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (clipRef.current) URL.revokeObjectURL(clipRef.current);
    };
  }, []);

  // Speaks the current Alex turn whenever a new turn begins.
  useEffect(() => {
    if (phase !== "alex" || !turnText) return undefined;
    const run = ++runRef.current;
    speakAndWait(turnText).then(() => {
      if (runRef.current === run) setPhase("ready");
    });
    return () => {
      runRef.current += 1;
    };
  }, [phase, turnText]);

  async function checkMicrophone() {
    setMicMessage(null);
    if (typeof MediaRecorder === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setMicMessage(ERRORS.unsupported);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
      setMicMessage("Micrófono listo. / Microphone ready.");
    } catch (caught) {
      setMicMessage(ERRORS[recordingErrorKey(caught)]);
    }
  }

  function beginInterview() {
    setPhase("alex");
  }

  async function startRecording() {
    setError(null);
    if (typeof MediaRecorder === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setError(ERRORS.unsupported);
      return;
    }
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (caught) {
      setError(ERRORS[recordingErrorKey(caught)]);
      return;
    }
    const chunks = [];
    const recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) chunks.push(event.data);
    };
    recorder.onstop = () => {
      stream.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      if (clipRef.current) URL.revokeObjectURL(clipRef.current);
      const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
      blobRef.current = blob;
      clipRef.current = URL.createObjectURL(blob);
      setClip(clipRef.current);
      setPhase("recorded");
    };
    streamRef.current = stream;
    recorderRef.current = recorder;
    recorder.start();
    setPhase("recording");
    capRef.current = setTimeout(stopRecording, MAX_RECORD_SECONDS[partIndex] * 1000);
  }

  function stopRecording() {
    clearTimeout(capRef.current);
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
  }

  function reRecord() {
    if (clipRef.current) URL.revokeObjectURL(clipRef.current);
    clipRef.current = null;
    blobRef.current = null;
    setClip(null);
    setPhase("ready");
  }

  // Uploads the answer for this turn, then advances. On failure the recording stays and the learner can retry.
  async function saveAndAdvance() {
    setError(null);
    if (alreadySaved) {
      advance({ skipped: false });
      return;
    }
    const blob = blobRef.current;
    if (!blob || blob.size === 0) {
      setError("La grabación está vacía. Grábala de nuevo. / The recording is empty. Please record it again.");
      return;
    }
    if (onSaveClip) {
      setSaving(true);
      try {
        await onSaveClip({ part: part.id, turn: turnIndex + 1, blob, fileName: `${part.id}${turnIndex + 1}.webm` });
      } catch {
        setSaving(false);
        setError("No pudimos guardar tu respuesta. Revisa tu conexión y vuelve a intentarlo. / We could not save your answer. Check your connection and try again.");
        return;
      }
      setSaving(false);
    }
    advance({ skipped: false });
  }

  function repeatTurn() {
    if (repeats >= 1) return; // Master spec: repeat once verbatim, then move on.
    setRepeats(1);
    setPhase("alex");
  }

  function advance({ skipped }) {
    const nextLog = [...log, { part: part.id, turn: turnIndex + 1, skipped, repeated: repeats > 0 }];
    setLog(nextLog);
    stopSpeech();
    setRepeats(0);
    setClip(null);
    if (clipRef.current) URL.revokeObjectURL(clipRef.current);
    clipRef.current = null;
    blobRef.current = null;

    const lastTurn = turnIndex >= part.turns.length - 1;
    if (!lastTurn) {
      setTurnIndex(turnIndex + 1);
      setPhase("alex");
      return;
    }
    const lastPart = partIndex >= SPEAKING_PARTS.length - 1;
    if (lastPart) {
      setPhase("done");
      onDone(nextLog);
      return;
    }
    setPartIndex(partIndex + 1);
    setTurnIndex(0);
    setPhase("alex");
  }

  // After the last turn the parent shows the submission status.
  if (phase === "done") return null;

  if (phase === "micCheck") {
    return (
      <div className="space-y-5">
        <p className="text-base text-slate-700">
          Prueba de sonido (no calificada). Revisa tu micrófono antes de empezar. / Sound check (unscored). Check your microphone before you start.
        </p>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={checkMicrophone} className={OUTLINE}>Probar micrófono / Test microphone</button>
          <button type="button" onClick={beginInterview} className={PRIMARY}>Empezar con Alex / Start with Alex</button>
        </div>
        {micMessage && <p role="status" className="text-sm text-slate-700">{micMessage}</p>}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <p className="text-sm font-semibold text-teal-800">{part.title}</p>
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <p className="text-sm font-semibold text-slate-600">Alex · Turno {turnIndex + 1} de {part.turns.length}</p>
        <p className="mt-2 text-lg text-ink">
          {phase === "alex" ? "Alex está hablando… / Alex is speaking…" : turnText}
        </p>
      </div>

      {phase === "ready" && alreadySaved && (
        <div className="space-y-3">
          <p className="text-sm text-emerald-800">Esta respuesta ya está guardada. / This answer is already saved.</p>
          <button type="button" onClick={saveAndAdvance} className={PRIMARY}>Siguiente / Next</button>
        </div>
      )}
      {phase === "ready" && !alreadySaved && (
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={startRecording} className={DANGER}>● Responder / Answer</button>
          {repeats === 0 && <button type="button" onClick={repeatTurn} className={OUTLINE}>Repetir / Repeat</button>}
          <button type="button" onClick={() => advance({ skipped: true })} className={OUTLINE}>Omitir turno / Skip turn</button>
        </div>
      )}
      {phase === "recording" && (
        <button type="button" onClick={stopRecording} className={DANGER}>■ Terminar respuesta / Stop</button>
      )}
      {phase === "recorded" && (
        <div className="flex flex-wrap items-center gap-3">
          {clip && <audio controls src={clip} aria-label={`Respuesta del turno ${turnIndex + 1}`} className="h-10 max-w-full" />}
          <button type="button" onClick={reRecord} disabled={saving} className={OUTLINE}>Grabar de nuevo / Re-record</button>
          <button type="button" onClick={saveAndAdvance} disabled={saving} className={PRIMARY}>
            {saving ? "Guardando… / Saving…" : "Siguiente / Next"}
          </button>
        </div>
      )}
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

      <p className="text-xs text-slate-500">
        Parte {partIndex + 1} de {SPEAKING_PARTS.length} · Turnos omitidos: {log.filter((e) => e.skipped).length}
      </p>
    </div>
  );
}
