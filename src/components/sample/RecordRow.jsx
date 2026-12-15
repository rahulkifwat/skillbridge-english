"use client";

import { useEffect, useRef, useState } from "react";
import { PendingAction } from "@/components/ui/primitives";
import { RECORDING_ERRORS as ERRORS, recordingErrorKey } from "@/lib/sampleRecording";

// One pronunciation row. The model audio is pending. The learner records and replays their own voice
// with the browser's MediaRecorder. Recordings stay in this browser session.
export default function RecordRow({ row }) {
  const [status, setStatus] = useState("idle"); // idle | recording | recorded
  const [error, setError] = useState(null);
  const [url, setUrl] = useState(null);
  const recorderRef = useRef(null);
  const streamRef = useRef(null);
  const urlRef = useRef(null);

  useEffect(() => {
    return () => {
      if (recorderRef.current?.state === "recording") recorderRef.current.stop();
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  async function start() {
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
    try {
      const chunks = [];
      const recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.push(event.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        if (urlRef.current) URL.revokeObjectURL(urlRef.current);
        urlRef.current = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType || "audio/webm" }));
        setUrl(urlRef.current);
        setStatus("recorded");
      };
      streamRef.current = stream;
      recorderRef.current = recorder;
      recorder.start();
      setStatus("recording");
    } catch {
      stream.getTracks().forEach((track) => track.stop());
      setError(ERRORS.failed);
    }
  }

  function stop() {
    recorderRef.current?.stop();
  }

  const label = row.second ? `${row.first} / ${row.second}` : row.first;

  return (
    <li className="grid gap-4 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-[1fr_auto] md:items-center">
      <p className="text-base text-ink">
        <span className="font-bold">{row.label}</span> · {label}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <PendingAction label="▶ Escuchar a Maya" note="El modelo de Maya aún no está disponible." />
        {status === "recording" ? (
          <button type="button" onClick={stop} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">
            ■ Detener grabación
          </button>
        ) : (
          <button type="button" onClick={start} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">
            ● Grabar mi voz
          </button>
        )}
        {url && <audio controls src={url} aria-label={`Mi grabación ${row.label}`} className="h-10 max-w-full" />}
      </div>
      {error && <p role="alert" className="text-sm text-red-700 md:col-span-2">{error}</p>}
    </li>
  );
}
