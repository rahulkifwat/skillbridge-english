"use client";

import Link from "next/link";
import { usePortal } from "@/components/portal/PortalShell";
import { currentLessonHref } from "@/lib/courseApi";
import { UNIT1 } from "@/content/unit1";

const PUBLISHED_UNITS = [1];

export default function MyCourses({ locale, stages }) {
  const t = (es, en) => (locale === "en" ? en : es);
  const { progress } = usePortal();
  const passed = progress.lessons.filter((lesson) => lesson.passed).length;
  const started = progress.lessons.some((lesson) => lesson.partA || lesson.partB || lesson.bestScore !== null);

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-ink p-6 text-white sm:p-8" aria-labelledby="unit-1">
        <p className="text-sm font-semibold text-teal-300">{t("Unidad 1", "Unit 1")} · {UNIT1.cefr}</p>
        <h2 id="unit-1" className="mt-1 text-2xl font-bold">{t("Fundamentos", "Foundations")}</h2>
        <p className="mt-2 text-base text-white/85">
          {t(`${passed} de 8 lecciones aprobadas`, `${passed} of 8 lessons passed`)}
          {progress.passedAt && ` · ${t("Unidad aprobada", "Unit passed")}`}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={currentLessonHref(progress)} className="rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700">
            {progress.passedAt ? t("Repasar la unidad", "Review the unit") : started ? t("Continuar", "Continue") : t("Empezar", "Start")}
          </Link>
          <Link href="/mi-espacio/unidad-1" className="rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold hover:bg-white/10">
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
                {Array.from({ length: 6 }, (_, i) => index * 6 + i + 1).map((unit) => (
                  <li key={unit}>
                    {PUBLISHED_UNITS.includes(unit) ? (
                      <Link href={`/mi-espacio/unidad-${unit}`} className="block rounded-lg border border-teal-700 px-3 py-3 text-sm font-semibold text-teal-800 hover:bg-teal-50">
                        {t("Unidad", "Unit")} {unit}
                        <span className="block font-normal">{t("Disponible", "Available")}</span>
                      </Link>
                    ) : (
                      <span className="block rounded-lg bg-slate-100 px-3 py-3 text-sm text-slate-600">
                        {t("Unidad", "Unit")} {unit}
                        <span className="block">{t("Próximamente", "Coming soon")}</span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
