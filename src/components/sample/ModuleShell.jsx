import { FALLBACK_LABEL } from "@/lib/sampleAudio";

// Frame shared by the four modules: number, duration, title and the spec's on-screen instruction.
export function ModuleShell({ id, n, minutes, title, instruction, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
        Módulo {n} · {minutes} minutos
      </p>
      <h2 id={`${id}-title`} className="mt-1 text-xl font-bold text-ink sm:text-2xl">{title}</h2>
      <p className="mt-3 text-base italic leading-relaxed text-slate-700">“{instruction}”</p>
      <div className="mt-6">{children}</div>
    </section>
  );
}

// Tells the learner when a button is using the temporary speech voice, or when audio is not available.
export function AudioNote({ source }) {
  if (source === "speech") return <p className="mt-2 text-xs text-slate-600">{FALLBACK_LABEL}</p>;
  if (source === "unsupported") return <p role="alert" className="mt-2 text-sm text-red-700">Este navegador no puede reproducir audio.</p>;
  return null;
}
