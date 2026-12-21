"use client";

import { usePortal } from "@/components/portal/PortalShell";
import { unitProgress } from "@/lib/courseApi";

export default function ProgressPanel({ locale, units }) {
  const t = (es, en) => (locale === "en" ? en : es);
  const { progress } = usePortal();

  function status(row) {
    if (row.passed) return t("Aprobada", "Passed");
    if (row.bestScore !== null) return t("Por mejorar", "Keep practicing");
    return row.unlocked ? t("Disponible", "Available") : t("Bloqueada", "Locked");
  }

  return (
    <div className="space-y-10">
      <p className="max-w-3xl text-base text-slate-700">
        {t(
          "En cada unidad, las lecciones valen 60 puntos y la simulación, 40. Para aprobar necesitas el 80 % en cada lección y en la simulación. Guardamos tu mejor puntaje.",
          "In each unit, lessons are worth 60 points and the simulation 40. To pass you need 80% in every lesson and in the simulation. We keep your best score."
        )}
      </p>
      {units.map((unit) => {
        const current = unitProgress(progress, unit.number);
        const rows = [
          ...unit.lessons.map((lesson, i) => ({ name: `${lesson.number}. ${lesson.title}`, max: 25, ...current.lessons[i] })),
          { name: t("Simulación final", "Final simulation"), ...current.capstone },
        ];
        return (
          <section key={unit.number} aria-labelledby={`progress-${unit.number}`}>
            <h2 id={`progress-${unit.number}`} className="text-xl font-bold text-ink">
              {t("Unidad", "Unit")} {unit.number} · {unit.name[locale]}
            </h2>
            <p className="mt-2 text-base text-slate-700">
              {t("Puntaje de la unidad", "Unit score")}: <strong className="text-2xl text-ink">{current.unitScore}</strong> / 100
            </p>
            <table className="mt-4 w-full text-left text-sm sm:text-base">
              <thead>
                <tr className="border-b border-slate-300 text-slate-600">
                  <th scope="col" className="py-3 pr-3 font-semibold">{t("Lección", "Lesson")}</th>
                  <th scope="col" className="py-3 pr-3 font-semibold">{t("Mejor puntaje", "Best score")}</th>
                  <th scope="col" className="py-3 font-semibold">{t("Estado", "Status")}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.name} className="border-b border-slate-200">
                    <th scope="row" className="py-3 pr-3 font-medium text-ink">{row.name}</th>
                    <td className="whitespace-nowrap py-3 pr-3">{row.bestScore === null ? "—" : `${row.bestScore} / ${row.max}`}</td>
                    <td className="py-3">{status(row)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        );
      })}
    </div>
  );
}
