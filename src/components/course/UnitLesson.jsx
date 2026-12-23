"use client";

import { useState } from "react";
import Link from "next/link";
import VideoSlot from "@/components/course/VideoSlot";
import { speakAndWait } from "@/lib/placementSpeech";
import TeacherPractice from "@/components/course/TeacherPractice";
import { VisualIntro, VisualPractice } from "@/components/course/LessonVisuals";
import SpeakButton from "@/components/course/SpeakButton";
import { usePortal } from "@/components/portal/PortalShell";
import { completePart, PASS_SCORE, submitLesson, unitHref, unitProgress } from "@/lib/courseApi";

const PRIMARY = "rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50";
const OUTLINE = "rounded-lg border border-teal-700 px-4 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-50";
const PANEL = "space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm";
const INPUT = "w-full rounded-lg border border-slate-300 bg-white p-3 text-base";
const LOCKED = "rounded-xl bg-slate-100 p-5 text-base text-slate-700";

// The full sentence for a fill-in item: the blank filled, the Spanish clue in brackets removed.
const fullSentence = (prompt, answer) => prompt.replace("___", answer).replace(/\s*\([^()]*\)\s*$/, "");

export default function UnitLesson({ unit, lesson, visual, nextId, locale }) {
  const en = locale === "en";
  const t = (es, english) => (en ? english : es);

  const { progress, setProgress } = usePortal();
  const current = unitProgress(progress, unit);
  const mine = current.lessons.find((item) => item.id === lesson.id);
  const saveFailed = t("No pudimos guardar tu avance. Revisa tu conexión e intenta de nuevo.", "We could not save your progress. Check your connection and try again.");

  // Part A: the four teacher cards must all be opened, then the learner confirms.
  const [openedTeachers, setOpenedTeachers] = useState([]);
  const [partAMessage, setPartAMessage] = useState(null);

  // Part B: each model counts as reviewed when it is played or its translation is shown.
  const [reviewed, setReviewed] = useState([]);
  const [translationShown, setTranslationShown] = useState([]);
  const [playing, setPlaying] = useState(null);
  const [partBFailed, setPartBFailed] = useState(false);

  // Parts C and D.
  const [responses, setResponses] = useState({});
  const [result, setResult] = useState(null); // { score, max, passed, answers: { c1: { correct, key } } }
  const [sending, setSending] = useState(false);
  const [submitMessage, setSubmitMessage] = useState(null);

  function markTeacherOpened(name) {
    setOpenedTeachers((list) => (list.includes(name) ? list : [...list, name]));
  }

  async function confirmPartA() {
    if (openedTeachers.length < lesson.teachers.length) {
      setPartAMessage(t("Abre las cuatro tarjetas de los profesores antes de continuar.", "Open all four teacher cards before continuing."));
      return;
    }
    setPartAMessage(null);
    try {
      setProgress((await completePart(unit, lesson.id, "partA")).progress);
    } catch {
      setPartAMessage(saveFailed);
    }
  }

  function markReviewed(i) {
    if (reviewed.includes(i)) return;
    const next = [...reviewed, i];
    setReviewed(next);
    if (next.length === lesson.models.length && !mine.partB) savePartB();
  }

  async function savePartB() {
    setPartBFailed(false);
    try {
      setProgress((await completePart(unit, lesson.id, "partB")).progress);
    } catch {
      setPartBFailed(true);
    }
  }

  async function listen(i) {
    setPlaying(i);
    markReviewed(i);
    await speakAndWait(lesson.models[i].en);
    setPlaying(null);
  }

  function toggleTranslation(i) {
    setTranslationShown((list) => (list.includes(i) ? list.filter((x) => x !== i) : [...list, i]));
    markReviewed(i);
  }

  function setResponse(key, value) {
    setResponses((current) => ({ ...current, [key]: value }));
    setResult(null);
    setSubmitMessage(null);
  }

  // Every answer is required, because checking shows the answer key.
  async function submit() {
    const total = lesson.drills.length + lesson.items.length;
    const missing = total - Object.values(responses).filter((value) => value.trim()).length;
    if (missing > 0) {
      setResult(null);
      setSubmitMessage(t(`Faltan ${missing} respuestas. Complétalas antes de comprobar.`, `${missing} answers are missing. Complete them before checking.`));
      return;
    }
    let outcome;
    setSending(true);
    try {
      const data = await submitLesson(unit, lesson.id, responses);
      outcome = data.result;
      setProgress(data.progress);
    } catch {
      setResult(null);
      setSubmitMessage(saveFailed);
      return;
    } finally {
      setSending(false);
    }
    setResult(outcome);
    setSubmitMessage(
      outcome.passed
        ? t(`¡Aprobado! ${outcome.score} de ${outcome.max}.`, `Passed! ${outcome.score} of ${outcome.max}.`)
        : t(`${outcome.score} de ${outcome.max}. Necesitas ${PASS_SCORE} para avanzar. Revisa y vuelve a intentar.`, `${outcome.score} of ${outcome.max}. You need ${PASS_SCORE} to move on. Review and try again.`)
    );
  }

  const itemLabel = { rewrite: "", order: t("Ordena: ", "Put in order: "), fix: t("Corrige: ", "Correct: ") };

  if (!mine.unlocked) {
    return (
      <div className={LOCKED} role="status">
        {current.unlocked
          ? t("Esta lección se abre cuando completes la anterior con 20 de 25 puntos.", "This lesson opens when you complete the previous one with 20 of 25 points.")
          : t("Esta unidad se abre cuando apruebes la anterior.", "This unit opens when you pass the previous one.")}
      </div>
    );
  }

  const fallbackCard = (
    <div className="space-y-3 rounded-xl bg-teal-50 p-5">
      <p className="text-sm font-semibold text-teal-900">{t("Resumen de la lección", "Lesson summary")}</p>
      <p className="text-base text-slate-800">{lesson.goal[locale]}</p>
      <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
        {lesson.teachers.map((teacher) => (
          <li key={teacher.name}>
            {teacher.name}: {teacher.focus}
          </li>
        ))}
      </ul>
      <p className="text-xs text-slate-500">{t("Video próximamente. Completa el audio y los ejercicios.", "Video lesson coming soon. Complete the audio and the practice below.")}</p>
    </div>
  );

  return (
    <div className="space-y-8">
      <VisualIntro visual={visual} t={t} />

      {/* Part A */}
      <section className={PANEL} aria-labelledby="part-a">
        <h2 id="part-a" className="text-lg font-semibold text-ink">
          {t("Parte A · Video y profesores", "Part A · Video and teachers")}
        </h2>
        <VideoSlot slotId={lesson.videoSlot} title={lesson.title} fallback={fallbackCard} />
        <div className="space-y-2">
          {lesson.teachers.map((teacher) => (
            <details
              key={teacher.name}
              className="rounded-lg border border-slate-200 p-4"
              onToggle={(event) => {
                if (event.currentTarget.open) markTeacherOpened(teacher.name);
              }}
            >
              <summary className="cursor-pointer text-sm font-semibold text-ink">
                {teacher.name} · {teacher.focus}
              </summary>
              {teacher.text && <p className="mt-3 text-base leading-relaxed text-slate-700">{teacher.text}</p>}
              {teacher.textEs && <p lang="es" className="mt-2 text-base leading-relaxed text-slate-700">{teacher.textEs}</p>}
              {teacher.example && (
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <p lang="en" className="text-base font-semibold text-ink">{teacher.example}</p>
                  <SpeakButton text={teacher.example} title={t("Escuchar el ejemplo", "Hear the example")} />
                </div>
              )}
              {teacher.words && (
                <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4">
                  {teacher.words.map(([word, meaning]) => (
                    <div key={word}>
                      <dt lang="en" className="text-base font-semibold text-ink">
                        <button type="button" onClick={() => speakAndWait(word)} className="hover:text-teal-800 hover:underline" aria-label={`▶ ${word}`}>
                          {word} <span aria-hidden="true" className="text-xs text-teal-700">▶</span>
                        </button>
                      </dt>
                      <dd lang="es" className="text-sm text-slate-600">{meaning}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {teacher.practice?.map((practice) => <TeacherPractice key={practice.kind} practice={practice} t={t} />)}
            </details>
          ))}
        </div>
        {mine.partA ? (
          <p className="text-sm font-semibold text-emerald-800">✓ {t("Parte A completa", "Part A complete")}</p>
        ) : (
          <div className="space-y-2">
            <button type="button" onClick={confirmPartA} className={PRIMARY}>
              {t("Confirmo que vi la lección", "I have reviewed the lesson")}
            </button>
            {partAMessage && <p role="alert" className="text-sm text-red-700">{partAMessage}</p>}
          </div>
        )}
      </section>

      {/* Part B */}
      <section className={PANEL} aria-labelledby="part-b">
        <h2 id="part-b" className="text-lg font-semibold text-ink">
          {t("Parte B · 12 modelos", "Part B · 12 models")}
        </h2>
        <p className="text-sm text-slate-600">
          {t(`Revisados: ${mine.partB ? lesson.models.length : reviewed.length} de ${lesson.models.length}`, `Reviewed: ${mine.partB ? lesson.models.length : reviewed.length} of ${lesson.models.length}`)}
        </p>
        {partBFailed && (
          <p role="alert" className="text-sm text-red-700">
            {saveFailed}{" "}
            <button type="button" onClick={savePartB} className="font-semibold underline">{t("Reintentar", "Retry")}</button>
          </p>
        )}
        <ol className="space-y-3">
          {lesson.models.map((model, i) => (
            <li key={i} className="rounded-lg border border-slate-200 p-4">
              <p className="text-base font-semibold text-ink">{model.en}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" onClick={() => listen(i)} disabled={playing !== null && playing !== i} className={OUTLINE}>
                  ▶ {t("Escuchar", "Listen")}
                </button>
                <button type="button" onClick={() => toggleTranslation(i)} className={OUTLINE}>
                  {translationShown.includes(i) ? t("Ocultar traducción", "Hide translation") : t("Ver traducción", "Show translation")}
                </button>
              </div>
              {translationShown.includes(i) && (
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <p lang="es" className="text-sm text-slate-700">{model.es}</p>
                  <SpeakButton text={model.es} lang="es-CO" title={t("Escuchar en español", "Hear it in Spanish")} />
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>

      <VisualPractice visual={visual} t={t} />

      {/* Parts C and D */}
      <section className={PANEL} aria-labelledby="practice">
        <h2 id="practice" className="text-lg font-semibold text-ink">
          {t("Ejercicios · Partes C y D", "Practice · Parts C and D")}
        </h2>
        {!mine.practiceOpen ? (
          <p className={LOCKED}>
            {t("Completa la Parte A y la Parte B para abrir los ejercicios.", "Complete Part A and Part B to open the practice.")}
          </p>
        ) : (
          <>
            <p className="text-sm text-slate-600">
              {t(
                `Parte C: ${lesson.drills.length} puntos. Parte D: ${lesson.items.length} puntos. Total 25; necesitas ${PASS_SCORE}.`,
                `Part C: ${lesson.drills.length} points. Part D: ${lesson.items.length} points. Total 25; you need ${PASS_SCORE}.`
              )}
            </p>

            <h3 className="text-base font-semibold text-ink">{lesson.drills.some((drill) => drill.options) ? t("Parte C · Elige la opción correcta", "Part C · Choose the right option") : t("Parte C · Completa los espacios", "Part C · Fill in the blanks")}</h3>
            {lesson.choices && (
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-sm text-slate-600">{t("Usa cada opción una sola vez:", "Use each option once:")}</p>
                <p lang="en" className="mt-1 text-base font-semibold text-ink">{lesson.choices.join(" · ")}</p>
              </div>
            )}
            <ol className="space-y-3">
              {lesson.drills.map((drill, i) => {
                const prompt = typeof drill === "string" ? drill : drill.text;
                const key = `c${i + 1}`;
                const verdict = result?.answers[key];
                return (
                  <li key={key} className="space-y-1">
                    <label id={`${key}-label`} className="block text-base text-ink" htmlFor={drill.options ? undefined : key}>
                      {i + 1}. {prompt}
                    </label>
                    {drill.options ? (
                      <div role="radiogroup" aria-labelledby={`${key}-label`} className="flex flex-wrap gap-2">
                        {drill.options.map((option) => (
                          <button
                            key={option}
                            type="button"
                            role="radio"
                            aria-checked={responses[key] === option}
                            onClick={() => setResponse(key, option)}
                            className={`rounded-lg border px-4 py-2 text-base font-semibold ${responses[key] === option ? "border-teal-700 bg-teal-700 text-white" : "border-slate-300 bg-white text-ink hover:bg-slate-50"}`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <input
                        id={key}
                        type="text"
                        autoComplete="off"
                        spellCheck={false}
                        value={responses[key] || ""}
                        onChange={(e) => setResponse(key, e.target.value)}
                        className={INPUT}
                      />
                    )}
                    {verdict && !verdict.correct && (
                      <p className="text-sm text-red-700">{t("Respuesta correcta:", "Correct answer:")} {verdict.key}</p>
                    )}
                    {verdict && (
                      <SpeakButton text={fullSentence(prompt, verdict.key)} label={verdict.correct ? "✓" : undefined} title={t("Escuchar la oración correcta", "Hear the correct sentence")} />
                    )}
                  </li>
                );
              })}
            </ol>

            <h3 className="text-base font-semibold text-ink">
              {t("Parte D · Escribe la oración", "Part D · Write the sentence")}
            </h3>
            <p className="text-sm text-slate-600">
              {t("Escribe la oración completa con mayúscula inicial y signo final. Al ordenar, empieza una afirmación con el sujeto.", "Write the full sentence with a capital letter and final punctuation. When you order the words, start a statement with the subject.")}
            </p>
            <ol className="space-y-3">
              {lesson.items.map((item, i) => {
                const key = `i${i + 1}`;
                const verdict = result?.answers[key];
                return (
                  <li key={key} className="space-y-1">
                    <label className="block text-base text-ink" htmlFor={key}>
                      {i + 1}. {itemLabel[item.kind]}{item.text}
                    </label>
                    <input
                      id={key}
                      type="text"
                      autoComplete="off"
                      spellCheck={false}
                      value={responses[key] || ""}
                      onChange={(e) => setResponse(key, e.target.value)}
                      className={INPUT}
                    />
                    {verdict && !verdict.correct && (
                      <p className="text-sm text-red-700">{t("Respuesta correcta:", "Correct answer:")} {verdict.key}</p>
                    )}
                    {verdict && (
                      <SpeakButton text={verdict.key} label={verdict.correct ? "✓" : undefined} title={t("Escuchar la oración correcta", "Hear the correct sentence")} />
                    )}
                  </li>
                );
              })}
            </ol>

            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={submit} disabled={sending} className={PRIMARY}>
                {sending ? t("Comprobando…", "Checking…") : t("Comprobar respuestas", "Check answers")}
              </button>
              {submitMessage && (
                <p role="status" className="text-base font-semibold text-ink">
                  {submitMessage}
                </p>
              )}
            </div>
            {mine.passed && nextId && (
              <Link href={`${unitHref(unit)}/${nextId}`} className={PRIMARY}>
                {t("Siguiente lección", "Next lesson")}
              </Link>
            )}
            {mine.passed && !nextId && (
              <Link href={`${unitHref(unit)}/capstone`} className={PRIMARY}>
                {t("Ir a la simulación final", "Go to the final simulation")}
              </Link>
            )}
          </>
        )}
      </section>
    </div>
  );
}
