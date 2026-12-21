"use client";

import Link from "next/link";
import VideoSlot from "@/components/course/VideoSlot";
import { usePortal } from "@/components/portal/PortalShell";
import { PASS_SCORE, unitHref, unitProgress } from "@/lib/courseApi";

const PANEL = "space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm";

export default function UnitOverview({ unit, locale }) {
  const en = locale === "en";
  const t = (es, english) => (en ? english : es);
  const { progress } = usePortal();
  const current = unitProgress(progress, unit.number);
  const title = `${t("Unidad", "Unit")} ${unit.number} · ${unit.name[locale]}`;
  const lessons = unit.lessons;

  const introFallback = (
    <div className="space-y-2 rounded-xl bg-teal-50 p-5">
      <p className="text-base font-semibold text-teal-900">{title}</p>
      <p className="text-sm font-semibold text-slate-700">{t("Objetivos de aprendizaje", "Learning objectives")}</p>
      <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
        {lessons.map((lesson) => (
          <li key={lesson.id}>{lesson.goal[locale]}</li>
        ))}
      </ul>
      <p className="text-xs text-slate-600">{t("Video próximamente.", "Video coming soon.")}</p>
    </div>
  );

  return (
    <div className="space-y-8">
      <section className={PANEL} aria-labelledby="unit-intro">
        <h2 id="unit-intro" className="text-lg font-semibold text-ink">
          {t("Lo que vas a aprender", "What you will learn")} · {unit.cefr}
        </h2>
        <VideoSlot slotId={unit.introVideoSlot} title={title} fallback={introFallback} />
      </section>

      <section className={PANEL} aria-labelledby="lessons">
        <h2 id="lessons" className="text-lg font-semibold text-ink">
          {t("Lecciones", "Lessons")}
        </h2>
        <p className="text-sm text-slate-600">
          {t(
            `Para avanzar a la siguiente lección necesitas ${PASS_SCORE} de 25 puntos en los ejercicios.`,
            `To move on to the next lesson you need ${PASS_SCORE} of 25 points in the practice.`
          )}
        </p>
        {!current.unlocked && (
          <p role="status" className="rounded-lg bg-slate-100 p-4 text-base text-slate-700">
            {t(`Esta unidad se abre cuando apruebes la Unidad ${unit.number - 1}.`, `This unit opens when you pass Unit ${unit.number - 1}.`)}
          </p>
        )}
        <ol className="space-y-3">
          {lessons.map((lesson, index) => {
            const { unlocked, bestScore: best, passed } = current.lessons[index];
            return (
              <li key={lesson.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 p-4">
                <div>
                  <p className="text-sm font-semibold text-slate-600">
                    {t("Lección", "Lesson")} {lesson.number}
                  </p>
                  <p className="text-base text-ink">{lesson.title}</p>
                  <p className="text-xs text-slate-500">
                    {passed
                      ? t(`Aprobada · mejor puntuación ${best} de 25`, `Passed · best score ${best} of 25`)
                      : best !== null
                        ? t(`Mejor puntuación ${best} de 25`, `Best score ${best} of 25`)
                        : unlocked
                          ? t("Disponible", "Available")
                          : t("Bloqueada", "Locked")}
                  </p>
                </div>
                {unlocked ? (
                  <Link href={`${unitHref(unit.number)}/${lesson.id}`} className="rounded-lg border border-teal-700 px-4 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-50">
                    {t("Abrir", "Open")}
                  </Link>
                ) : (
                  <span className="text-sm text-slate-500">{t("Bloqueada", "Locked")}</span>
                )}
              </li>
            );
          })}
        </ol>
        {current.capstone.unlocked ? (
          <Link href={`${unitHref(unit.number)}/capstone`} className="inline-block rounded-lg border border-teal-700 px-4 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-50">
            {unit.capstone.title[locale]}
          </Link>
        ) : (
          <p className="text-sm text-slate-600">
            {t("La simulación final se abre al aprobar las ocho lecciones.", "The final simulation opens when you pass all eight lessons.")}
          </p>
        )}
        {current.capstone.bestScore !== null && (
          <p className="text-base font-semibold text-ink">
            {t("Puntaje de la unidad", "Unit score")}: {current.unitScore} / 100
          </p>
        )}
      </section>
    </div>
  );
}
