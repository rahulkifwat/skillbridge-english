"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { listSubmissions, PlacementApiError } from "@/lib/placementApi";

const PAGE_SIZE = 25;

const STATUS_LABEL = { started: "En progreso", complete: "Completo" };
const REVIEW_LABEL = { unreviewed: "Sin revisar", draft: "Borrador", final: "Final" };

function formatDate(value) {
  return value ? new Date(value).toLocaleString("es-CO", { dateStyle: "medium", timeStyle: "short" }) : "—";
}

export default function EvaluatorList() {
  const [filters, setFilters] = useState({ q: "", status: "", reviewStatus: "", payment: "" });
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    listSubmissions({ ...filters, page, limit: PAGE_SIZE })
      .then((res) => {
        if (active) {
          setError(null);
          setData(res);
        }
      })
      .catch((caught) => {
        if (active) setError(caught);
      });
    return () => {
      active = false;
    };
  }, [filters, page]);

  function update(patch) {
    setPage(1);
    setFilters((f) => ({ ...f, ...patch }));
  }

  if (error) {
    const denied = error instanceof PlacementApiError && (error.status === 401 || error.status === 403);
    return (
      <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">
        {denied ? (
          <>
            Necesitas iniciar sesión con una cuenta de evaluador. / You need to sign in with an evaluator account.{" "}
            <Link href="/evaluador/login" className="font-semibold underline">Entrar / Sign in</Link>
          </>
        ) : (
          "No pudimos cargar las evaluaciones. / We could not load the assessments."
        )}
      </div>
    );
  }

  const totalPages = data ? Math.max(1, Math.ceil(data.total / PAGE_SIZE)) : 1;

  return (
    <div className="space-y-6">
      <div className="grid gap-3 md:grid-cols-3">
        <input
          type="search"
          placeholder="Buscar por nombre, correo, WhatsApp o ID / Search by name, email, WhatsApp or ID"
          value={filters.q}
          onChange={(e) => update({ q: e.target.value })}
          className="w-full rounded-lg border border-slate-300 bg-white p-3 text-base md:col-span-3"
          aria-label="Buscar / Search"
        />
        <select
          value={filters.status}
          onChange={(e) => update({ status: e.target.value })}
          className="rounded-lg border border-slate-300 bg-white p-3 text-base"
          aria-label="Estado / Status"
        >
          <option value="">Todos los estados / All statuses</option>
          <option value="started">En progreso / In progress</option>
          <option value="complete">Completo / Complete</option>
        </select>
        <select
          value={filters.reviewStatus}
          onChange={(e) => update({ reviewStatus: e.target.value })}
          className="rounded-lg border border-slate-300 bg-white p-3 text-base"
          aria-label="Revisión / Review"
        >
          <option value="">Todas las revisiones / All reviews</option>
          <option value="unreviewed">Sin revisar / Unreviewed</option>
          <option value="draft">Borrador / Draft</option>
          <option value="final">Final / Final</option>
        </select>
        <select
          value={filters.payment}
          onChange={(e) => update({ payment: e.target.value })}
          className="rounded-lg border border-slate-300 bg-white p-3 text-base"
          aria-label="Pago / Payment"
        >
          <option value="">Todos los pagos / All payments</option>
          <option value="pending">Pago pendiente / Payment pending</option>
          <option value="paid">Pagado / Paid</option>
        </select>
      </div>

      <p className="text-sm text-slate-600" aria-live="polite">
        {data ? `${data.total} evaluaciones / assessments` : "Cargando… / Loading…"}
      </p>

      <ul className="grid gap-3 md:grid-cols-2">
        {(data?.items || []).map((item) => (
          <li key={item.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate font-semibold text-ink">{item.name || "—"}</p>
                <p className="truncate text-sm text-slate-600">{item.email || "—"}</p>
              </div>
              <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
                {REVIEW_LABEL[item.reviewStatus]}
              </span>
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-700">
              <div><dt className="text-slate-500">Estado / Status</dt><dd>{STATUS_LABEL[item.status]}</dd></div>
              <div><dt className="text-slate-500">Automática / Auto</dt><dd>{item.autoPoints} / {item.autoMax}</dd></div>
              <div><dt className="text-slate-500">Pago / Payment</dt><dd className={item.paid ? "text-emerald-800" : "font-semibold text-amber-800"}>{item.paid ? "Pagado / Paid" : "Pendiente / Pending"}</dd></div>
              <div><dt className="text-slate-500">Enviado / Submitted</dt><dd>{formatDate(item.completedAt || item.createdAt)}</dd></div>
            </dl>
            <Link href={`/evaluador/${item.id}`} className="mt-3 inline-block text-sm font-semibold text-teal-800 underline">
              Revisar / Review
            </Link>
          </li>
        ))}
      </ul>

      {data && data.items.length === 0 && (
        <p className="text-sm text-slate-600">No hay evaluaciones con estos filtros. / No assessments match these filters.</p>
      )}

      <nav className="flex items-center justify-between gap-3" aria-label="Paginación / Pagination">
        <button type="button" disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm disabled:opacity-40">
          Anterior / Previous
        </button>
        <span className="text-sm text-slate-600">{page} / {totalPages}</span>
        <button type="button" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm disabled:opacity-40">
          Siguiente / Next
        </button>
      </nav>
    </div>
  );
}
