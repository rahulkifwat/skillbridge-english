"use client";

import { usePortal } from "@/components/portal/PortalShell";
import { UNIT1 } from "@/content/unit1";

export default function ProgressPanel({ locale }) {
  const t = (es, en) => (locale === "en" ? en : es);
  const { progress } = usePortal();
  const rows = [
    ...UNIT1.lessons.map((lesson, i) => ({ name: `${lesson.number}. ${lesson.title}`, max: 25, ...progress.lessons[i] })),
    { name: t("Simulación final", "Final simulation"), max: 40, ...progress.capstone },
  ];

  function status(row) {
    if (row.passed) return t("Aprobada", "Passed");
    if (row.bestScore !== null) return t("Por mejorar", "Keep practicing");
    return row.unlocked ? t("Disponible", "Available") : t("Bloqueada", "Locked");
  }

  return (
    <div className="space-y-6">
      <p className="text-base text-slate-700">
        {t("Puntaje de la Unidad 1", "Unit 1 score")}: <strong className="text-2xl text-ink">{progress.unitScore}</strong> / 100
      </p>
      <p className="max-w-3xl text-sm text-slate-600">
        {t(
          "Las lecciones valen 60 puntos y la simulación, 40. Para aprobar la unidad necesitas el 80 % en cada lección y en la simulación. Guardamos tu mejor puntaje.",
          "Lessons are worth 60 points and the simulation 40. To pass the unit you need 80% in every lesson and in the simulation. We keep your best score."
        )}
      </p>
      <table className="w-full text-left text-sm sm:text-base">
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
    </div>
  );
}
