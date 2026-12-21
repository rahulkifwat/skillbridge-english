"use client";

import { useState } from "react";
import Link from "next/link";
import { login, PlacementApiError, register } from "@/lib/placementApi";
import { isValidEmail } from "@/lib/api";

const PANEL = "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm";
const PRIMARY = "rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50";
const INPUT = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base";

// Sign-in and account creation use the existing /api/auth endpoints.
export default function AuthForm({ t, onSignedIn }) {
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
      } else if (caught instanceof PlacementApiError && (caught.status === 400 || caught.status === 429)) {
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
        {mode === "login" ? t("Inicia sesión", "Sign in") : t("Crea tu cuenta", "Create your account")}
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
      {mode === "login" && (
        <Link href="/recuperar-contrasena" className="inline-block text-sm font-semibold text-teal-800 underline">
          {t("Olvidé mi contraseña", "I forgot my password")}
        </Link>
      )}
    </form>
  );
}
