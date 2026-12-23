"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { getSpeechSpeed, setSpeechSpeed, speakAndWait, stopSpeech, subscribeSpeechSpeed, wait } from "@/lib/placementSpeech";

// Plays one text, or a list of texts one after the other. `label` is shown; `title` is for screen readers.
export default function SpeakButton({ text, lang = "en-US", label, title, className = "", gap = 350 }) {
  const [playing, setPlaying] = useState(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  async function play() {
    if (playing) {
      stopSpeech();
      setPlaying(false);
      return;
    }
    setPlaying(true);
    const lines = Array.isArray(text) ? text : [text];
    for (const [i, line] of lines.entries()) {
      if (!mounted.current) return;
      if (i > 0) await wait(gap);
      await speakAndWait(line, { lang });
    }
    if (mounted.current) setPlaying(false);
  }

  return (
    <button
      type="button"
      onClick={play}
      aria-label={title || (Array.isArray(text) ? undefined : `▶ ${text}`)}
      aria-pressed={playing}
      className={`inline-flex items-center gap-1 rounded-lg border border-teal-700 px-3 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-50 ${className}`}
    >
      <span aria-hidden="true">{playing ? "■" : "▶"}</span>
      {label}
    </button>
  );
}

// Normal or slow voice, kept for the whole site on this device.
export function SpeedToggle({ t }) {
  const speed = useSyncExternalStore(subscribeSpeechSpeed, getSpeechSpeed, () => "normal");
  return (
    <div role="group" aria-label={t("Velocidad del audio", "Audio speed")} className="flex gap-1 text-sm">
      {["normal", "slow"].map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={speed === option}
          onClick={() => setSpeechSpeed(option)}
          className={`rounded-lg px-3 py-2 font-semibold ${speed === option ? "bg-teal-700 text-white" : "bg-slate-100 text-ink hover:bg-slate-200"}`}
        >
          {option === "normal" ? t("Audio normal", "Normal audio") : t("Audio lento", "Slow audio")}
        </button>
      ))}
    </div>
  );
}
