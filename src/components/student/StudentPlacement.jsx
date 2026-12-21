"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { assessmentPaymentLink } from "@/lib/academy";
import { myPlacementAttempts, studentReportUrl } from "@/lib/placementApi";

const PANEL = "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm";
const BTN = "rounded-lg px-5 py-3 text-sm font-semibold disabled:opacity-50";
const PRIMARY = `${BTN} bg-teal-600 text-white hover:bg-teal-700`;
const OUTLINE = `${BTN} border-2 border-teal-600 text-teal-800 hover:bg-teal-50`;

function formatDate(value, locale) {
  return value ? new Date(value).toLocaleDateString(locale === "en" ? "en-US" : "es-CO", { dateStyle: "medium" }) : "—";
}

function statusLine(item, t) {
  if (item.resultHeld) return t("Tu resultado está listo", "Your result is ready");
  if (item.reviewStatus === "final") return t("Resultado final", "Final result");
  if (item.status === "complete") return t("En revisión por un evaluador", "Under review by an evaluator");
  return t("Evaluación sin terminar", "Assessment not finished");
}

function AttemptCard({ item, t, locale }) {
  const isFinal = item.reviewStatus === "final" && !item.resultHeld;
  return (
    <li className="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-600">{t("Fecha", "Date")}: {formatDate(item.createdAt, locale)}</p>
          <p className="text-base font-semibold text-ink">{statusLine(item, t)}</p>
        </div>
        {isFinal && (
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900">{t("Final", "Final")}</span>
        )}
      </div>

      {isFinal && (
        <dl className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg bg-teal-50 p-3">
            <dt className="text-xs font-semibold text-teal-900">{t("Nivel CEFR", "CEFR level")}</dt>
            <dd className="text-lg font-semibold text-ink">{item.cefr}</dd>
          </div>
          <div className="rounded-lg bg-teal-50 p-3">
            <dt className="text-xs font-semibold text-teal-900">{t("Unidad recomendada", "Recommended unit")}</dt>
            <dd className="text-lg font-semibold text-ink">{t("Unidad", "Unit")} {item.unit}</dd>
          </div>
          <div className="rounded-lg bg-teal-50 p-3">
            <dt className="text-xs font-semibold text-teal-900">{t("Fecha de resultado", "Result date")}</dt>
            <dd className="text-lg font-semibold text-ink">{formatDate(item.finalizedAt, locale)}</dd>
          </div>
          <p className="sm:col-span-3 text-sm text-slate-700">{item.unitTitle}</p>
        </dl>
      )}

      {isFinal && (
        <p className="text-sm text-slate-700">
          {item.unit === 1
            ? t("Los COP 50.000 de tu evaluación se abonan al 100 % a tu primer mes de estudio.", "Your COP 50,000 assessment fee is credited 100% toward your first month of study.")
            : t("Los COP 50.000 cubren tu evaluación oral y la revisión académica. Tu mensualidad inicia al matricularte en la unidad asignada.", "The COP 50,000 fee covers your speaking evaluation and academic review. Regular monthly tuition begins when you enroll in your assigned unit.")}
        </p>
      )}

      {item.resultHeld && (
        <p className="text-base text-slate-700">{t("Lo verás aquí cuando la academia confirme tu pago.", "You will see it here once the academy confirms your payment.")}</p>
      )}

      {item.status === "complete" && (
        <p className="text-sm text-slate-700">
          {t("Pago de la evaluación", "Assessment payment")}: <strong>{item.paid ? t("recibido", "received") : t("pendiente", "pending")}</strong>
          {!item.paid && (
            <>
              {" · "}
              <a href={assessmentPaymentLink({ id: item.id })} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-800 underline">
                {t("Pagar por WhatsApp", "Pay via WhatsApp")}
              </a>
            </>
          )}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        {isFinal && (
          <a href={studentReportUrl(item.id)} download className={OUTLINE}>
            {t("Descargar informe PDF", "Download PDF report")}
          </a>
        )}
        {item.c1?.open && (
          <Link href={`/mi-espacio/evaluacion/${item.id}/c1`} className={PRIMARY}>
            {t("Abrir prueba avanzada", "Open advanced check")}
          </Link>
        )}
        {item.c1?.submitted && !item.c1?.open && (
          <p className="text-sm text-slate-700">{t("Prueba avanzada enviada.", "Advanced check submitted.")}</p>
        )}
      </div>
    </li>
  );
}

// The My Space shell handles sign-in, so this only loads and lists the attempts.
export default function StudentPlacement({ locale = "es" }) {
  const t = (es, en) => (locale === "en" ? en : es);
  const [items, setItems] = useState(null); // null while loading
  const [failed, setFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    myPlacementAttempts()
      .then((list) => active && setItems(list.items || []))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, [reloadKey]);

  return (
    <div className="space-y-6">
      {failed && (
        <div role="alert" className="flex flex-wrap items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900">
          {t("No pudimos cargar tus evaluaciones. Intenta de nuevo.", "We could not load your assessments. Please try again.")}
          <button type="button" onClick={() => { setFailed(false); setReloadKey((k) => k + 1); }} className="font-semibold underline">
            {t("Reintentar", "Retry")}
          </button>
        </div>
      )}

      {!items && !failed && <p role="status" className="text-sm text-slate-600">{t("Cargando…", "Loading…")}</p>}

      {items?.length === 0 && (
        <div className={`${PANEL} space-y-3`}>
          <p className="text-base font-semibold text-ink">{t("Aún no tienes evaluaciones de ubicación.", "You do not have any placement assessments yet.")}</p>
          <p className="text-sm text-slate-700">
            {t("Cuando completes la evaluación con esta cuenta, aparecerá aquí.", "Once you complete the assessment with this account, it will appear here.")}
          </p>
          <Link href="/evaluacion-de-ingreso/examen" className={PRIMARY}>{t("Ir a la evaluación", "Go to the assessment")}</Link>
        </div>
      )}

      {items?.length > 0 && (
        <ul className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <AttemptCard key={item.id} item={item} t={t} locale={locale} />
          ))}
        </ul>
      )}
    </div>
  );
}
