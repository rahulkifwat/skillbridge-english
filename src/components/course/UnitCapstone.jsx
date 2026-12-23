"use client";

import { useState } from "react";
import Link from "next/link";
import VideoSlot from "@/components/course/VideoSlot";
import { speakAndWait } from "@/lib/placementSpeech";
import SpeakButton from "@/components/course/SpeakButton";
import { usePortal } from "@/components/portal/PortalShell";
import { submitCapstone, unitHref, unitProgress } from "@/lib/courseApi";

const PRIMARY = "rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50";
const OUTLINE = "rounded-lg border border-teal-700 px-4 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-50";
const PANEL = "space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm";
const INPUT = "w-full rounded-lg border border-slate-300 bg-white p-3 text-base";

// Typed turns, graded by the backend against the target structures in the unit's source. The model
// answers arrive only after the learner has answered every turn.
export default function UnitCapstone({ unit, capstone, videoSlot, locale }) {
  const en = locale === "en";
  const t = (es, english) => (en ? english : es);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState(null);
  const [sending, setSending] = useState(false);
  const { progress, setProgress } = usePortal();
  const current = unitProgress(progress, unit);
  const nextUnit = unitProgress(progress, unit + 1);
  const [speaking, setSpeaking] = useState(null);

  const fallback = (
    <div className="space-y-2 rounded-xl bg-teal-50 p-5">
      <p className="text-base font-semibold text-teal-900">{capstone.title[locale]}</p>
      <p className="text-sm text-slate-700">{t("Video próximamente. Completa la simulación a continuación.", "Video coming soon. Complete the simulation below.")}</p>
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
      const data = await submitCapstone(unit, answers);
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
        : t(`${outcome.score} de ${outcome.max}. Necesitas ${current.capstone.pass}. Revisa los turnos marcados e intenta de nuevo.`, `${outcome.score} of ${outcome.max}. You need ${current.capstone.pass}. Review the marked turns and try again.`)
    );
  }

  async function speak(turn, text) {
    setSpeaking(turn);
    await speakAndWait(text);
    setSpeaking(null);
  }

  if (!current.capstone.unlocked) {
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
        <VideoSlot slotId={videoSlot} title={capstone.title[locale]} fallback={fallback} />
        <p className="text-base text-slate-700">{capstone.scene[locale]}</p>
        {capstone.table && (
          <table lang="en" className="w-full text-left text-sm sm:text-base">
            <thead>
              <tr className="border-b border-slate-300 text-slate-600">
                {capstone.table.columns.map((column) => (
                  <th key={column} scope="col" className="py-2 pr-3">{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {capstone.table.rows.map(([name, ...cells]) => (
                <tr key={name} className="border-b border-slate-200">
                  <th scope="row" className="py-2 pr-3 font-medium text-ink">{name}</th>
                  {cells.map((cell) => (
                    <td key={cell} className="py-2 pr-3">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {capstone.notes && <p lang="en" className="text-base text-ink">{capstone.notes}</p>}
        <p className="text-sm text-slate-600">
          {t(
            "Responde todos los turnos con una oración completa. Al final verás tu puntaje y los modelos.",
            "Reply to every turn in a full sentence. You will see your score and the model answers at the end."
          )}
        </p>
      </section>

      {capstone.turns.map((turn) => {
        const verdict = result?.answers[turn.turn];
        const reviewLesson = capstone.reviewLessons?.[turn.turn - 1];
        return (
          <section key={turn.turn} className={PANEL} aria-labelledby={`turn-${turn.turn}`}>
            <h3 id={`turn-${turn.turn}`} className="text-base font-semibold text-ink">
              {t("Turno", "Turn")} {turn.turn}
            </h3>
            <p className="text-base text-ink">“{turn.prompt}”</p>
            {turn.hint && <p className="text-sm text-slate-600">{turn.hint[locale]}</p>}
            <button
              type="button"
              onClick={() => speak(turn.turn, turn.prompt)}
              disabled={speaking !== null && speaking !== turn.turn}
              className={OUTLINE}
            >
              ▶ {t("Escuchar", "Listen")}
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
                <div className="flex flex-wrap items-center gap-2">
                  <p lang="en" className="text-base text-ink">{verdict.model}</p>
                  <SpeakButton text={verdict.model.replace(/\[[^\]]*\]/g, "")} title={t("Escuchar la respuesta modelo", "Hear the model answer")} />
                </div>
                {verdict.keyElements && (
                  <p className="text-sm text-slate-600">
                    {t("Elementos clave", "Key elements")}: {verdict.keyElements}
                  </p>
                )}
                {!verdict.correct && reviewLesson && (
                  <Link href={`${unitHref(unit)}/l0${reviewLesson}`} className="inline-block text-sm font-semibold text-teal-800 underline">
                    {t(`Repasar la lección ${reviewLesson}`, `Review lesson ${reviewLesson}`)}
                  </Link>
                )}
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
            {t("Puntaje de la unidad", "Unit score")}: {current.unitScore} / 100
          </p>
        )}
        {current.passed && nextUnit?.unlocked && (
          <Link href={unitHref(unit + 1)} className={`inline-block ${PRIMARY}`}>
            {t(`Ir a la Unidad ${unit + 1}`, `Go to Unit ${unit + 1}`)}
          </Link>
        )}
      </div>
    </div>
  );
}
