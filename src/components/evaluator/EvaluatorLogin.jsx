"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { currentUser, login, PlacementApiError } from "@/lib/placementApi";

const REVIEWER_ROLES = ["evaluator", "administrator", "super_admin"];
const PRIMARY = "rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50";

export default function EvaluatorLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await login(email.trim(), password);
      const me = await currentUser();
      const role = me?.user?.role;
      if (!REVIEWER_ROLES.includes(role)) {
        setError("Esta cuenta no tiene acceso de evaluador. / This account does not have evaluator access.");
        return;
      }
      router.push("/evaluador");
    } catch (caught) {
      setError(
        caught instanceof PlacementApiError && caught.status === 401
          ? "Correo o contraseña incorrectos. / Incorrect email or password."
          : "No pudimos iniciar sesión. Intenta de nuevo. / We could not sign you in. Please try again."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-5 rounded-2xl border border-slate-200 bg-white p-6" noValidate>
      <h1 className="text-xl font-semibold text-ink">Acceso de evaluadores / Evaluator sign in</h1>
      <label className="block space-y-1">
        <span className="text-sm font-semibold text-ink">Correo / Email</span>
        <input
          type="email"
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-slate-300 p-3 text-base"
          required
        />
      </label>
      <label className="block space-y-1">
        <span className="text-sm font-semibold text-ink">Contraseña / Password</span>
        <input
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border border-slate-300 p-3 text-base"
          required
        />
      </label>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <button type="submit" disabled={busy} className={PRIMARY}>
        {busy ? "Entrando… / Signing in…" : "Entrar / Sign in"}
      </button>
    </form>
  );
}
