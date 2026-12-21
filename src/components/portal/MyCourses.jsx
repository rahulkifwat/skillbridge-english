"use client";

import Link from "next/link";
import { usePortal } from "@/components/portal/PortalShell";
import { currentLessonHref, currentUnit, unitHref, unitProgress } from "@/lib/courseApi";

export default function MyCourses({ locale, stages, units }) {
  const t = (es, en) => (locale === "en" ? en : es);
  const { progress } = usePortal();
  const current = currentUnit(progress);
  const unit = units.find((item) => item.number === current.unit);
  const passed = current.lessons.filter((lesson) => lesson.passed).length;
  const started = current.lessons.some((lesson) => lesson.partA || lesson.partB || lesson.bestScore !== null);

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-ink p-6 text-white sm:p-8" aria-labelledby="current-unit">
        <p className="text-sm font-semibold text-teal-300">{t("Unidad", "Unit")} {unit.number} · {unit.cefr}</p>
        <h2 id="current-unit" className="mt-1 text-2xl font-bold">{unit.name[locale]}</h2>
        <p className="mt-2 text-base text-white/85">
          {t(`${passed} de 8 lecciones aprobadas`, `${passed} of 8 lessons passed`)}
          {current.passed && ` · ${t("Unidad aprobada", "Unit passed")}`}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={currentLessonHref(progress)} className="rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700">
            {current.passed ? t("Repasar la unidad", "Review the unit") : started ? t("Continuar", "Continue") : t("Empezar", "Start")}
          </Link>
          <Link href={unitHref(unit.number)} className="rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold hover:bg-white/10">
            {t("Ver las lecciones", "See the lessons")}
          </Link>
        </div>
      </section>

      <section aria-labelledby="all-units">
        <h2 id="all-units" className="text-xl font-bold text-ink">{t("Las 24 unidades", "All 24 units")}</h2>
        <div className="mt-4 space-y-6">
          {stages.map((stage, index) => (
            <div key={stage.range}>
              <h3 className="text-base font-semibold text-ink">
                {stage.name} <span className="font-normal text-slate-600">{stage.level}</span>
              </h3>
              <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
                {Array.from({ length: 6 }, (_, i) => index * 6 + i + 1).map((number) => {
                  const state = unitProgress(progress, number);
                  if (!state?.unlocked) {
                    return (
                      <li key={number} className="rounded-lg bg-slate-100 px-3 py-3 text-sm text-slate-600">
                        {t("Unidad", "Unit")} {number}
                        <span className="block">{state ? t(`Aprueba la Unidad ${number - 1}`, `Pass Unit ${number - 1} first`) : t("Próximamente", "Coming soon")}</span>
                      </li>
                    );
                  }
                  return (
                    <li key={number}>
                      <Link href={unitHref(number)} className="block rounded-lg border border-teal-700 px-3 py-3 text-sm font-semibold text-teal-800 hover:bg-teal-50">
                        {t("Unidad", "Unit")} {number}
                        <span className="block font-normal">{state.passed ? t("Aprobada", "Passed") : t("Disponible", "Available")}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
