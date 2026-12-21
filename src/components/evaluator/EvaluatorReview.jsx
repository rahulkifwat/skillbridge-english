"use client";

import Link from "next/link";
import PaymentPanel from "@/components/evaluator/PaymentPanel";
import { useEffect, useState } from "react";
import {
  audioUrl,
  finalizeReview,
  getSubmission,
  PlacementApiError,
  reportUrl,
  saveReview,
} from "@/lib/placementApi";

const WRITING_CRITERIA = [
  "Task coverage across both messages",
  "Organization and connections",
  "Vocabulary precision",
  "Grammar control",
  "Spelling and punctuation",
];
const SPEAKING_CRITERIA = [
  "Task completion and response to follow-up questions",
  "Fluency and coherence",
  "Vocabulary range",
  "Grammar control",
  "Intelligibility",
];
const CELLS = ["A", "B", "C"].flatMap((part) => [1, 2, 3].map((turn) => ({ part, turn })));
const SECTION_LABEL = { "01": "Gramática / Grammar", "02": "Vocabulario / Vocabulary", "03": "Lectura / Reading", "04": "Comprensión auditiva / Listening" };

const PANEL = "rounded-2xl border border-slate-200 bg-white p-5 space-y-4";
const LABEL = "text-sm font-semibold text-ink";
const INPUT = "w-full rounded-lg border border-slate-300 bg-white p-3 text-base disabled:bg-slate-100";
const BTN = "rounded-lg px-5 py-3 text-sm font-semibold disabled:opacity-50";
const PRIMARY = `${BTN} bg-teal-600 text-white hover:bg-teal-700`;
const OUTLINE = `${BTN} border-2 border-teal-600 text-teal-800 hover:bg-teal-50`;

function fromReview(review = {}) {
  return {
    writingRatings: review.writing?.ratings ?? [null, null, null, null, null],
    speakingRatings: review.speaking?.ratings ?? [null, null, null, null, null],
    branches: { B: review.speaking?.branches?.B ?? [], C: review.speaking?.branches?.C ?? [] },
    partBEvidence: review.speaking?.partBEvidence ?? {},
    comments: review.comments ?? "",
    report: {
      strengths: review.report?.strengths ?? "",
      firstGoal: review.report?.firstGoal ?? "",
      reviewDate: review.report?.reviewDate ?? "",
    },
    c1: { enabled: review.c1?.enabled ?? false, decision: review.c1?.decision ?? null, evidence: review.c1?.evidence ?? "" },
  };
}

// Builds the PATCH body. Ratings and branch lists are sent only when complete and valid, because the server
// rejects partial rubrics and empty branch lists.
function toPatch(form) {
  const patch = {};
  if (form.writingRatings.every((r) => Number.isInteger(r))) patch.writing = { ratings: form.writingRatings };
  const branches = {};
  if (form.branches.B.length) branches.B = form.branches.B;
  if (form.branches.C.length) branches.C = form.branches.C;
  patch.speaking = {
    ...(form.speakingRatings.every((r) => Number.isInteger(r)) ? { ratings: form.speakingRatings } : {}),
    ...(Object.keys(branches).length ? { branches } : {}),
    partBEvidence: form.partBEvidence,
  };
  patch.comments = form.comments;
  patch.report = {
    strengths: form.report.strengths,
    firstGoal: form.report.firstGoal,
    ...(form.report.reviewDate ? { reviewDate: form.report.reviewDate } : {}),
  };
  patch.c1 = { enabled: form.c1.enabled, decision: form.c1.decision, evidence: form.c1.evidence };
  return patch;
}

// Standard is exclusive: choosing it clears the alternatives, and choosing an alternative clears standard.
function toggleBranch(list, id) {
  if (id === "standard") return list.includes("standard") ? [] : ["standard"];
  const withoutStandard = list.filter((x) => x !== "standard");
  return withoutStandard.includes(id) ? withoutStandard.filter((x) => x !== id) : [...withoutStandard, id];
}

function RatingRow({ label, value, onChange, disabled }) {
  return (
    <label className="grid gap-2 sm:grid-cols-[1fr_auto] sm:items-center">
      <span className="text-sm text-ink">{label}</span>
      <select value={value ?? ""} onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))} disabled={disabled} className="rounded-lg border border-slate-300 bg-white p-2 text-base disabled:bg-slate-100">
        <option value="">—</option>
        {[0, 1, 2, 3].map((n) => (
          <option key={n} value={n}>{n}</option>
        ))}
      </select>
    </label>
  );
}

export default function EvaluatorReview({ id }) {
  const [data, setData] = useState(null);
  const [form, setForm] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);
  const [missing, setMissing] = useState([]);

  async function load() {
    const res = await getSubmission(id);
    setData(res);
    setForm(fromReview(res.submission.review));
    return res;
  }

  useEffect(() => {
    let active = true;
    getSubmission(id)
      .then((res) => {
        if (!active) return;
        setData(res);
        setForm(fromReview(res.submission.review));
      })
      .catch((caught) => {
        if (active) setLoadError(caught);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loadError) {
    const denied = loadError instanceof PlacementApiError && (loadError.status === 401 || loadError.status === 403);
    return (
      <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">
        {denied ? (
          <>Necesitas iniciar sesión como evaluador. / You need to sign in as an evaluator. <Link className="underline" href="/evaluador/login">Entrar / Sign in</Link></>
        ) : (
          "No encontramos esta evaluación. / This assessment could not be loaded."
        )}
      </p>
    );
  }
  if (!data || !form) return <p className="text-sm text-slate-600">Cargando… / Loading…</p>;

  const { submission, audio, guide } = data;
  const isFinal = submission.reviewStatus === "final";
  const log = submission.speakingLog || [];
  const recorded = new Set(audio.map((a) => `${a.part}${a.turn}`));
  const skipped = new Set(log.filter((e) => e.skipped).map((e) => `${e.part}${e.turn}`));

  const set = (patch) => setForm((f) => ({ ...f, ...patch }));

  async function save() {
    setBusy(true);
    setMessage(null);
    try {
      const res = await saveReview(id, toPatch(form));
      setMissing(res.missing || []);
      setMessage("Progreso guardado. / Progress saved.");
      return true;
    } catch (caught) {
      setMessage(caught instanceof PlacementApiError ? caught.message : "No pudimos guardar. Intenta de nuevo. / We could not save. Try again.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function finalize() {
    if (!(await save())) return;
    setBusy(true);
    try {
      await finalizeReview(id);
      await load();
      setMissing([]);
      setMessage("Revisión final. El informe ya está disponible. / Review finalized. The report is ready.");
    } catch (caught) {
      if (caught instanceof PlacementApiError && caught.missing?.length) {
        setMissing(caught.missing);
        setMessage("Faltan datos para finalizar. / Some required items are missing.");
      } else {
        setMessage("No pudimos finalizar. Intenta de nuevo. / We could not finalize. Try again.");
      }
    } finally {
      setBusy(false);
    }
  }

  const result = submission.result;

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold text-ink">{submission.name || "—"}</h1>
          <p className="break-all text-sm text-slate-600">{submission.email || "—"} · ID {submission.id.slice(0, 8)}</p>
          {submission.whatsapp && (
            <a href={`https://wa.me/${submission.whatsapp.slice(1)}`} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-teal-800 underline">
              WhatsApp {submission.whatsapp}
            </a>
          )}
        </div>
        <span className="rounded-full bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-800">
          {isFinal ? "Final" : submission.reviewStatus === "draft" ? "Borrador / Draft" : "Sin revisar / Unreviewed"}
        </span>
      </header>

      <PaymentPanel submission={submission} holdsResult={data.holdUnpaidResults && (!isFinal || submission.paymentRequired)} />

      {isFinal && result && (
        <section className={PANEL} aria-label="Resultado final">
          <p className={LABEL}>Resultado final / Final result</p>
          <p className="text-base text-ink">Total: {result.total} / 100 · {result.cefr} · Unidad {result.unit} — {result.unitTitle}</p>
          <a href={reportUrl(id)} download className={PRIMARY}>Descargar informe PDF / Download PDF report</a>
        </section>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <section className={PANEL} aria-label="Secciones automáticas">
          <p className={LABEL}>Secciones 01–04 (automáticas) / Auto-graded 01–04</p>
          <ul className="space-y-1 text-sm text-slate-700">
            {Object.entries(submission.sections || {}).map(([key, s]) => (
              <li key={key}>{SECTION_LABEL[key]}: {s.points} / {s.max} ({s.correct} correctas / correct)</li>
            ))}
          </ul>
          <p className="text-sm text-slate-700">Total automático / Auto total: {submission.autoPoints} / {submission.autoMax}</p>
          <div>
            <p className={LABEL}>Notas de comprensión auditiva / Listening notes</p>
            <p className="mt-1 whitespace-pre-wrap text-sm text-slate-700">{submission.notes || "—"}</p>
          </div>
        </section>

        <section className={PANEL} aria-label="Escritura">
          <p className={LABEL}>Escritura / Writing</p>
          {["A", "B"].map((key) => (
            <div key={key}>
              <p className="text-sm font-semibold text-slate-700">Tarea {key} / Task {key}</p>
              <p className="mt-1 whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-sm text-ink">{submission.writing?.[key] || "—"}</p>
            </div>
          ))}
        </section>
      </div>

      <section className={PANEL} aria-label="Grabaciones de expresión oral">
        <p className={LABEL}>Grabaciones (expresión oral) / Speaking recordings</p>
        <p className="text-xs text-slate-500">Solo se reproducen aquí, con sesión de evaluador. / Playable only here, with an evaluator session.</p>
        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {CELLS.map(({ part, turn }) => {
            const key = `${part}${turn}`;
            return (
              <li key={key} className="rounded-lg border border-slate-200 p-3">
                <p className="text-sm font-semibold text-slate-700">Parte {part} · Turno {turn}</p>
                {recorded.has(key) ? (
                  <audio controls preload="none" src={audioUrl(id, part, turn)} className="mt-2 w-full" aria-label={`Parte ${part} turno ${turn}`} />
                ) : skipped.has(key) ? (
                  <p className="mt-2 text-sm text-slate-500">Omitido / Skipped</p>
                ) : (
                  <p className="mt-2 text-sm text-amber-700">Sin grabación / No recording</p>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className={PANEL} aria-label="Ramas">
        <p className={LABEL}>Ramas completadas / Branches completed</p>
        <p className="text-xs text-slate-500">Marca lo que el aprendiz hizo en la grabación. Estándar no combina con otras. / Mark what the learner did. Standard cannot be combined.</p>
        {[
          { part: "B", options: [{ id: "standard", label: "Flujo estándar / Standard flow" }, ...guide.partB.branches], disabled: isFinal },
          { part: "C", options: [{ id: "standard", label: "Flujo estándar / Standard flow" }, ...guide.partC.alternatives], disabled: isFinal },
        ].map(({ part, options, disabled }) => (
          <fieldset key={part} className="space-y-2" disabled={disabled}>
            <legend className="text-sm font-semibold text-slate-700">Parte {part} / Part {part}</legend>
            {options.map((option) => (
              <label key={option.id} className="flex items-start gap-3 text-sm">
                <input
                  type="checkbox"
                  className="mt-1"
                  checked={form.branches[part].includes(option.id)}
                  onChange={() => set({ branches: { ...form.branches, [part]: toggleBranch(form.branches[part], option.id) } })}
                />
                <span>
                  {option.label}
                  {option.alexSays && <span className="block text-xs text-slate-500">Alex: “{option.alexSays}”</span>}
                </span>
              </label>
            ))}
          </fieldset>
        ))}
        <fieldset className="space-y-2" disabled={isFinal}>
          <legend className="text-sm font-semibold text-slate-700">Evidencia Parte B / Part B evidence</legend>
          {guide.partB.evidence.map((item) => (
            <label key={item.id} className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={form.partBEvidence[item.id] === true}
                onChange={(e) => set({ partBEvidence: { ...form.partBEvidence, [item.id]: e.target.checked } })}
              />
              {item.label}
            </label>
          ))}
        </fieldset>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className={PANEL} aria-label="Rúbrica de escritura">
          <p className={LABEL}>Rúbrica de escritura (0–3) / Writing rubric (0–3)</p>
          {WRITING_CRITERIA.map((label, i) => (
            <RatingRow
              key={label}
              label={label}
              value={form.writingRatings[i]}
              disabled={isFinal}
              onChange={(v) => set({ writingRatings: form.writingRatings.map((r, j) => (j === i ? v : r)) })}
            />
          ))}
        </section>

        <section className={PANEL} aria-label="Rúbrica de expresión oral">
          <p className={LABEL}>Rúbrica de expresión oral (0–3) / Speaking rubric (0–3)</p>
          {SPEAKING_CRITERIA.map((label, i) => (
            <RatingRow
              key={label}
              label={label}
              value={form.speakingRatings[i]}
              disabled={isFinal}
              onChange={(v) => set({ speakingRatings: form.speakingRatings.map((r, j) => (j === i ? v : r)) })}
            />
          ))}
        </section>
      </div>

      <section className={PANEL} aria-label="Prueba avanzada C1">
        <p className={LABEL}>Prueba avanzada C1 (puntajes 85–100) / Advanced check C1 (scores 85–100)</p>
        <label className="flex items-center gap-3 text-sm">
          <input
            type="checkbox"
            checked={form.c1.enabled}
            disabled={isFinal}
            onChange={(e) => set({ c1: { ...form.c1, enabled: e.target.checked } })}
          />
          Abrir la prueba para este aprendiz / Open the check for this learner
        </label>
        {submission.c1Writing && (
          <div>
            <p className="text-sm font-semibold text-slate-700">Respuesta C1 / C1 response</p>
            <p className="mt-1 whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-sm text-ink">{submission.c1Writing}</p>
          </div>
        )}
        <fieldset className="space-y-2" disabled={isFinal}>
          <legend className="text-sm font-semibold text-slate-700">Decisión / Decision</legend>
          <label className="flex items-center gap-3 text-sm">
            <input type="radio" name="c1-decision" checked={form.c1.decision === "unit_23"} onChange={() => set({ c1: { ...form.c1, decision: "unit_23" } })} />
            Confirmar Unidad 23 / Confirm Unit 23
          </label>
          <label className="flex items-center gap-3 text-sm">
            <input type="radio" name="c1-decision" checked={form.c1.decision === "unit_19"} onChange={() => set({ c1: { ...form.c1, decision: "unit_19" } })} />
            Revisar preparación para Unidad 19 / Check Unit 19 readiness
          </label>
        </fieldset>
        <label className="block space-y-1">
          <span className={LABEL}>Evidencia C1 / C1 evidence</span>
          <textarea className={INPUT} rows={3} value={form.c1.evidence} disabled={isFinal} onChange={(e) => set({ c1: { ...form.c1, evidence: e.target.value } })} />
        </label>
      </section>

      <section className={PANEL} aria-label="Informe para el estudiante">
        <p className={LABEL}>Informe para el estudiante / Student report</p>
        <label className="block space-y-1">
          <span className="text-sm text-ink">Lo que ya hace bien / What the learner already does well</span>
          <textarea className={INPUT} rows={3} value={form.report.strengths} disabled={isFinal} onChange={(e) => set({ report: { ...form.report, strengths: e.target.value } })} />
        </label>
        <label className="block space-y-1">
          <span className="text-sm text-ink">Primer objetivo de práctica / First practice goal</span>
          <textarea className={INPUT} rows={3} value={form.report.firstGoal} disabled={isFinal} onChange={(e) => set({ report: { ...form.report, firstGoal: e.target.value } })} />
        </label>
        <label className="block space-y-1">
          <span className="text-sm text-ink">Fecha de seguimiento / Review date (vacío = 30 días después / blank = 30 days after)</span>
          <input type="date" className={INPUT} value={form.report.reviewDate} disabled={isFinal} onChange={(e) => set({ report: { ...form.report, reviewDate: e.target.value } })} />
        </label>
      </section>

      <section className={PANEL} aria-label="Comentarios">
        <label className="block space-y-1">
          <span className={LABEL}>Comentarios del evaluador / Evaluator comments</span>
          <textarea className={INPUT} rows={5} value={form.comments} disabled={isFinal} onChange={(e) => set({ comments: e.target.value })} />
        </label>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        {!isFinal && (
          <>
            <button type="button" disabled={busy} onClick={save} className={OUTLINE}>Guardar progreso / Save progress</button>
            <button type="button" disabled={busy} onClick={finalize} className={PRIMARY}>Finalizar revisión / Finalize review</button>
          </>
        )}
        {message && <p role="status" className="text-sm text-slate-700">{message}</p>}
      </div>

      {missing.length > 0 && (
        <div role="alert" className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          <p className="font-semibold">Pendiente / Still needed:</p>
          <ul className="list-inside list-disc">
            {missing.map((item) => (
              <li key={typeof item === "string" ? item : `${item.part}${item.turn}`}>
                {typeof item === "string" ? item : `Grabación ${item.part}${item.turn} / Recording ${item.part}${item.turn}`}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
