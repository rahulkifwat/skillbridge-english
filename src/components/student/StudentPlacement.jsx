"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { currentUser, login, logout, myPlacementAttempts, PlacementApiError, register, studentReportUrl } from "@/lib/placementApi";
import { isValidEmail } from "@/lib/api";

const PANEL = "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm";
const BTN = "rounded-lg px-5 py-3 text-sm font-semibold disabled:opacity-50";
const PRIMARY = `${BTN} bg-teal-600 text-white hover:bg-teal-700`;
const OUTLINE = `${BTN} border-2 border-teal-600 text-teal-800 hover:bg-teal-50`;
const INPUT = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base";

function formatDate(value, locale) {
  return value ? new Date(value).toLocaleDateString(locale === "en" ? "en-US" : "es-CO", { dateStyle: "medium" }) : "—";
}

// Sign-in and account creation use the existing /api/auth endpoints.
function AuthForm({ t, onSignedIn }) {
  const [mode, setMode] = useState("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  async function submit(event) {
    event.preventDefault();
    setError(null);
    if (!isValidEmail(email)) {
      setError(t("Escribe un correo válido.", "Enter a valid email address."));
      return;
    }
    if (mode === "register" && fullName.trim().length < 2) {
      setError(t("Escribe tu nombre completo.", "Enter your full name."));
      return;
    }
    if (password.length < 8) {
      setError(t("La contraseña debe tener al menos 8 caracteres.", "The password must be at least 8 characters."));
      return;
    }
    setBusy(true);
    try {
      if (mode === "register") {
        await register({ fullName: fullName.trim(), email: email.trim(), password });
      } else {
        await login(email.trim(), password);
      }
      onSignedIn();
    } catch (caught) {
      if (caught instanceof PlacementApiError && caught.status === 401) {
        setError(t("Correo o contraseña incorrectos.", "Incorrect email or password."));
      } else if (caught instanceof PlacementApiError && caught.status === 409) {
        setError(t("Ya existe una cuenta con este correo. Inicia sesión.", "An account with this email already exists. Please sign in."));
      } else if (caught instanceof PlacementApiError && caught.status === 400) {
        setError(caught.message);
      } else {
        setError(t("No pudimos conectar. Intenta de nuevo.", "We could not connect. Please try again."));
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className={`${PANEL} mx-auto max-w-md space-y-5`} noValidate>
      <h2 className="text-lg font-semibold text-ink">
        {mode === "login" ? t("Inicia sesión para ver tus evaluaciones", "Sign in to see your assessments") : t("Crea tu cuenta", "Create your account")}
      </h2>
      {mode === "register" && (
        <label className="block">
          <span className="text-sm font-semibold text-ink">{t("Nombre completo", "Full name")}</span>
          <input className={INPUT} value={fullName} onChange={(e) => setFullName(e.target.value)} autoComplete="name" />
        </label>
      )}
      <label className="block">
        <span className="text-sm font-semibold text-ink">{t("Correo electrónico", "Email")}</span>
        <input type="email" className={INPUT} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" />
      </label>
      <label className="block">
        <span className="text-sm font-semibold text-ink">{t("Contraseña", "Password")}</span>
        <input
          type="password"
          className={INPUT}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
        />
      </label>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={busy} className={PRIMARY}>
          {busy ? t("Enviando…", "Sending…") : mode === "login" ? t("Entrar", "Sign in") : t("Crear cuenta", "Create account")}
        </button>
        <button type="button" onClick={() => setMode(mode === "login" ? "register" : "login")} className="text-sm font-semibold text-teal-800 underline">
          {mode === "login" ? t("No tengo cuenta", "I need an account") : t("Ya tengo cuenta", "I already have an account")}
        </button>
      </div>
    </form>
  );
}

function statusLine(item, t) {
  if (item.reviewStatus === "final") return t("Resultado final", "Final result");
  if (item.status === "complete") return t("En revisión por un evaluador", "Under review by an evaluator");
  return t("Evaluación sin terminar", "Assessment not finished");
}

function AttemptCard({ item, t, locale }) {
  const isFinal = item.reviewStatus === "final";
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

export default function StudentPlacement({ locale = "es" }) {
  const t = (es, en) => (locale === "en" ? en : es);

  // "checking" while the session is read, then "signedOut" or "signedIn".
  const [auth, setAuth] = useState("checking");
  const [user, setUser] = useState(null);
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [authNotice, setAuthNotice] = useState(null);

  useEffect(() => {
    let active = true;
    currentUser()
      .then(async (data) => {
        if (!active) return;
        const account = data.user || null;
        setUser(account);
        setAuth("signedIn");
        setRefreshing(true);
        const list = await myPlacementAttempts();
        if (!active) return;
        setItems(list.items || []);
        setError(null);
      })
      .catch((caught) => {
        if (!active) return;
        if (caught instanceof PlacementApiError && caught.status === 401) {
          setAuth("signedOut");
        } else {
          setError(t("No pudimos cargar tus evaluaciones. Intenta de nuevo.", "We could not load your assessments. Please try again."));
          setAuth("signedIn");
        }
      })
      .finally(() => {
        if (active) setRefreshing(false);
      });
    return () => {
      active = false;
    };
    // The translator changes only with the locale cookie, which is set before this page renders.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadKey]);

  async function handleSignOut() {
    try {
      await logout();
    } catch {
      // Even if the call fails, the learner asked to leave, so the view resets.
    }
    setUser(null);
    setItems([]);
    setAuth("signedOut");
    setAuthNotice(t("Sesión cerrada.", "Signed out."));
  }

  if (auth === "checking") {
    return <p role="status" className="text-sm text-slate-600">{t("Cargando…", "Loading…")}</p>;
  }

  if (auth === "signedOut") {
    return (
      <div className="space-y-4">
        {authNotice && <p role="status" className="text-sm text-slate-700">{authNotice}</p>}
        <AuthForm t={t} onSignedIn={() => { setAuthNotice(null); setAuth("checking"); setReloadKey((k) => k + 1); }} />
        <p className="mx-auto max-w-md text-center text-sm text-slate-600">
          {t("¿Aún no has hecho la evaluación?", "Haven't taken the assessment yet?")}{" "}
          <Link href="/evaluacion-de-ingreso/examen" className="font-semibold text-teal-800 underline">{t("Empezar aquí", "Start here")}</Link>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-base text-slate-700">
          {t("Hola", "Hello")}, <span className="font-semibold text-ink">{user?.fullName || user?.email}</span>
        </p>
        <button type="button" onClick={handleSignOut} className={OUTLINE}>{t("Cerrar sesión", "Sign out")}</button>
      </div>

      {error && (
        <div role="alert" className="flex flex-wrap items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900">
          {error}
          <button type="button" onClick={() => { setError(null); setAuth("checking"); setReloadKey((k) => k + 1); }} className="font-semibold underline">
            {t("Reintentar", "Retry")}
          </button>
        </div>
      )}

      {refreshing && <p role="status" className="text-sm text-slate-600">{t("Actualizando…", "Updating…")}</p>}

      {!refreshing && !error && items.length === 0 && (
        <div className={`${PANEL} space-y-3`}>
          <p className="text-base font-semibold text-ink">{t("Aún no tienes evaluaciones de ubicación.", "You do not have any placement assessments yet.")}</p>
          <p className="text-sm text-slate-700">
            {t("Cuando completes la evaluación con esta cuenta, aparecerá aquí.", "Once you complete the assessment with this account, it will appear here.")}
          </p>
          <Link href="/evaluacion-de-ingreso/examen" className={PRIMARY}>{t("Ir a la evaluación", "Go to the assessment")}</Link>
        </div>
      )}

      {items.length > 0 && (
        <ul className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <AttemptCard key={item.id} item={item} t={t} locale={locale} />
          ))}
        </ul>
      )}
    </div>
  );
}
