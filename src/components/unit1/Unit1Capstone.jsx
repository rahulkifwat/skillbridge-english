"use client";

import { useState } from "react";
import UnitVideoSlot from "@/components/unit1/UnitVideoSlot";
import { speakAndWait } from "@/lib/placementSpeech";
import { usePortal } from "@/components/portal/PortalShell";
import { CAPSTONE_PASS, submitCapstone } from "@/lib/courseApi";

const PRIMARY = "rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50";
const OUTLINE = "rounded-lg border border-teal-700 px-4 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-50";
const PANEL = "space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm";
const INPUT = "w-full rounded-lg border border-slate-300 bg-white p-3 text-base";

// Eight typed turns, graded by the backend against the target structures in the package. The model
// answers arrive only after the learner has answered every turn.
export default function Unit1Capstone({ capstone, videoSlot, locale }) {
  const en = locale === "en";
  const t = (es, english) => (en ? english : es);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState(null);
  const [sending, setSending] = useState(false);
  const { progress, setProgress } = usePortal();
  const [speaking, setSpeaking] = useState(null);

  const fallback = (
    <div className="space-y-2 rounded-xl bg-teal-50 p-5">
      <p className="text-base font-semibold text-teal-900">{capstone.title}</p>
      <p className="text-base text-slate-800">{capstone.setting}</p>
      <p className="text-sm text-slate-700">{capstone.role}</p>
    </div>
  );

  function setAnswer(turn, value) {
    setAnswers((current) => ({ ...current, [turn]: value }));
    setResult(null);
    setMessage(null);
  }

  async function submit() {
    const missing = capstone.turns.filter((turn) => !(answers[turn.turn] || "").trim()).length;
    if (missing > 0) {
      setMessage(t(`Faltan ${missing} turnos por responder.`, `${missing} turns still need a reply.`));
      return;
    }
    let outcome;
    setSending(true);
    try {
      const data = await submitCapstone(answers);
      outcome = data.result;
      setProgress(data.progress);
    } catch {
      setResult(null);
      setMessage(t("No pudimos evaluar tus respuestas. Revisa tu conexión e intenta de nuevo.", "We could not check your replies. Check your connection and try again."));
      return;
    } finally {
      setSending(false);
    }
    setResult(outcome);
    setMessage(
      outcome.passed
        ? t(`¡Aprobado! ${outcome.score} de ${outcome.max}.`, `Passed! ${outcome.score} of ${outcome.max}.`)
        : t(`${outcome.score} de ${outcome.max}. Necesitas ${CAPSTONE_PASS}. Revisa los turnos marcados e intenta de nuevo.`, `${outcome.score} of ${outcome.max}. You need ${CAPSTONE_PASS}. Review the marked turns and try again.`)
    );
  }

  async function speak(turn, text) {
    setSpeaking(turn);
    await speakAndWait(text);
    setSpeaking(null);
  }

  if (!progress.capstone.unlocked) {
    return (
      <p role="status" className="rounded-xl bg-slate-100 p-5 text-base text-slate-700">
        {t("La simulación final se abre al aprobar las ocho lecciones.", "The final simulation opens when you pass all eight lessons.")}
      </p>
    );
  }

  return (
    <div className="space-y-8">
      <section className={PANEL} aria-labelledby="scenario">
        <h2 id="scenario" className="text-lg font-semibold text-ink">
          {t("Escenario", "Scenario")}
        </h2>
        <UnitVideoSlot slotId={videoSlot} title={capstone.title} fallback={fallback} />
        <p className="text-base text-slate-700">{capstone.setting}</p>
        <p className="text-base text-slate-700">{capstone.role}</p>
        <p className="text-sm text-slate-600">
          {t(
            "Responde los ocho turnos con una oración completa. Usa datos ficticios. Al final verás tu puntaje y los modelos.",
            "Reply to all eight turns in a full sentence. Use made-up details. You will see your score and the model answers at the end."
          )}
        </p>
      </section>

      {capstone.turns.map((turn) => {
        const verdict = result?.answers[turn.turn];
        return (
          <section key={turn.turn} className={PANEL} aria-labelledby={`turn-${turn.turn}`}>
            <h3 id={`turn-${turn.turn}`} className="text-base font-semibold text-ink">
              {t("Turno", "Turn")} {turn.turn}
            </h3>
            <p className="text-base text-ink">“{turn.prompt}”</p>
            <button
              type="button"
              onClick={() => speak(turn.turn, turn.prompt)}
              disabled={speaking !== null && speaking !== turn.turn}
              className={OUTLINE}
            >
              ▶ {t("Escuchar a la coordinadora", "Listen to the coordinator")}
            </button>
            <label className="block space-y-1" htmlFor={`answer-${turn.turn}`}>
              <span className="text-sm font-semibold text-ink">{t("Tu respuesta", "Your reply")}</span>
              <textarea
                id={`answer-${turn.turn}`}
                rows={2}
                value={answers[turn.turn] || ""}
                onChange={(e) => setAnswer(turn.turn, e.target.value)}
                className={INPUT}
              />
            </label>
            {verdict && (
              <div className="space-y-2 rounded-lg bg-slate-50 p-4">
                <p className={`text-sm font-semibold ${verdict.correct ? "text-emerald-800" : "text-red-700"}`}>
                  {verdict.correct ? t("✓ Correcto", "✓ Correct") : t("✗ Revisa este turno", "✗ Review this turn")}
                </p>
                <p className="text-sm font-semibold text-slate-700">{t("Respuesta modelo", "Model answer")}</p>
                <p className="text-base text-ink">{verdict.model}</p>
                <p className="text-sm text-slate-600">
                  {t("Elementos clave", "Key elements")}: {verdict.keyElements}
                </p>
              </div>
            )}
          </section>
        );
      })}

      <div className="space-y-3">
        <button type="button" onClick={submit} disabled={sending} className={PRIMARY}>
          {sending ? t("Evaluando…", "Checking…") : t("Evaluar simulación", "Check simulation")}
        </button>
        {message && <p role="status" className="text-base font-semibold text-ink">{message}</p>}
        {result && (
          <p className="text-base text-ink">
            {t("Puntaje de la unidad", "Unit score")}: {progress.unitScore} / 100
          </p>
        )}
      </div>
    </div>
  );
}
