"use client";

import { useState } from "react";
import { PlacementApiError, savePayment } from "@/lib/placementApi";

const METHODS = {
  nequi: "Nequi",
  pse: "PSE",
  daviplata: "DaviPlata",
  bancolombia: "Transferencia Bancolombia / Bancolombia transfer",
  card: "Tarjeta / Card",
  cash: "Efectivo / Cash",
  other: "Otro / Other",
};

function formatDate(value) {
  return new Date(value).toLocaleString("es-CO", { dateStyle: "medium", timeStyle: "short" });
}

// The academy confirms the transfer itself and records it here. It does not change the review.
// holdsResult: the student sees the result only once the payment is recorded.
export default function PaymentPanel({ submission, holdsResult }) {
  const [payment, setPayment] = useState(submission.payment || null);
  const [history, setHistory] = useState(submission.paymentHistory || []);
  const [method, setMethod] = useState("");
  const [reference, setReference] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  async function send(body) {
    setBusy(true);
    setError(null);
    try {
      const data = await savePayment(submission.id, body);
      setPayment(data.payment);
      setHistory(data.paymentHistory);
      setMethod("");
      setReference("");
      setConfirming(false);
    } catch (caught) {
      setError(caught instanceof PlacementApiError && caught.status === 409 ? caught.message : "No pudimos guardar el pago. Intenta de nuevo. / We could not save the payment. Try again.");
    } finally {
      setBusy(false);
    }
  }

  function record(event) {
    event.preventDefault();
    if (!method) {
      setError("Elige el medio de pago. / Choose the payment method.");
      return;
    }
    send({ paid: true, method, reference });
  }

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5" aria-label="Pago">
      <h2 className="text-base font-semibold text-ink">
        Pago de COP 50.000 / COP 50,000 payment:{" "}
        <span className={payment ? "text-emerald-800" : "text-amber-800"}>{payment ? "recibido / received" : "pendiente / pending"}</span>
      </h2>

      {!payment && holdsResult && (
        <p className="text-sm text-slate-700">El estudiante verá su resultado cuando registres el pago. / The student will see the result once you record the payment.</p>
      )}

      {payment ? (
        <>
          <p className="text-sm text-slate-700">
            {METHODS[payment.method]}
            {payment.reference && ` · Ref. ${payment.reference}`} · {formatDate(payment.at)} · {payment.byName}
          </p>
          {confirming ? (
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm text-ink">¿Quitar este pago?{holdsResult && " El estudiante dejará de ver su resultado."} / Remove this payment?{holdsResult && " The student will no longer see the result."}</p>
              <button type="button" disabled={busy} onClick={() => send({ paid: false })} className="rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">Sí, quitar / Yes, remove</button>
              <button type="button" onClick={() => setConfirming(false)} className="text-sm font-semibold text-teal-800 underline">Cancelar / Cancel</button>
            </div>
          ) : (
            <button type="button" onClick={() => setConfirming(true)} className="text-sm font-semibold text-teal-800 underline">Corregir / Correct</button>
          )}
        </>
      ) : (
        <form onSubmit={record} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
          <label className="block">
            <span className="text-sm font-semibold text-ink">Medio de pago / Method</span>
            <select value={method} onChange={(e) => setMethod(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-3 text-base">
              <option value="">—</option>
              {Object.entries(METHODS).map(([id, label]) => (
                <option key={id} value={id}>{label}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-ink">Referencia (opcional) / Reference (optional)</span>
            <input type="text" maxLength={80} value={reference} onChange={(e) => setReference(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-3 text-base" />
          </label>
          <button type="submit" disabled={busy} className="rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50">Marcar como pagado / Mark as paid</button>
        </form>
      )}

      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

      {history.length > 1 && (
        <details className="text-sm text-slate-700">
          <summary className="cursor-pointer font-semibold">Historial / History</summary>
          <ul className="mt-2 space-y-1">
            {history.map((entry) => (
              <li key={entry.at}>
                {formatDate(entry.at)} · {entry.byName} · {entry.paid ? `pagado / paid (${METHODS[entry.method]}${entry.reference ? `, ref. ${entry.reference}` : ""})` : "pago quitado / payment removed"}
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}
