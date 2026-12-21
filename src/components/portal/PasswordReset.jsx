"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { isValidEmail } from "@/lib/api";
import { PlacementApiError, requestPasswordReset, resetPassword } from "@/lib/placementApi";

const PRIMARY = "inline-block rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50";
const INPUT = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base";

function subscribeHash(onChange) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}
const readToken = () => new URLSearchParams(window.location.hash.slice(1)).get("token") || "";

// Without a token: asks for the email address. With the token from the emailed link: asks for the new password.
export default function PasswordReset({ locale }) {
  const t = (es, en) => (locale === "en" ? en : es);
  const token = useSyncExternalStore(subscribeHash, readToken, () => null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [done, setDone] = useState(null); // "sent" | "changed"

  async function run(action, next) {
    setError(null);
    setBusy(true);
    try {
      await action();
      setDone(next);
    } catch (caught) {
      const known = caught instanceof PlacementApiError && [400, 429, 503].includes(caught.status);
      setError(known ? caught.message : t("No pudimos conectar. Intenta de nuevo.", "We could not connect. Please try again."));
    } finally {
      setBusy(false);
    }
  }

  function sendLink(event) {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setError(t("Escribe un correo válido.", "Enter a valid email address."));
      return;
    }
    run(() => requestPasswordReset(email.trim()), "sent");
  }

  function savePassword(event) {
    event.preventDefault();
    if (password.length < 8) {
      setError(t("La contraseña debe tener al menos 8 caracteres.", "The password must be at least 8 characters."));
      return;
    }
    if (password !== repeat) {
      setError(t("Las contraseñas no coinciden.", "The passwords do not match."));
      return;
    }
    run(() => resetPassword(token, password), "changed");
  }

  function askAgain() {
    setError(null);
    window.location.hash = "";
  }

  if (token === null) return null;

  if (done === "changed") {
    return (
      <div role="status" className="space-y-4">
        <p className="text-base text-slate-700">{t("Tu contraseña cambió. Ya puedes iniciar sesión.", "Your password has changed. You can now sign in.")}</p>
        <Link href="/mi-espacio" className={PRIMARY}>{t("Iniciar sesión", "Sign in")}</Link>
      </div>
    );
  }

  if (done === "sent" && !token) {
    return (
      <p role="status" className="text-base text-slate-700">
        {t(
          "Si hay una cuenta con ese correo, te enviamos un enlace. Vence en 30 minutos. Revisa también la carpeta de spam.",
          "If there is an account with that email, we have sent a link. It expires in 30 minutes. Check your spam folder too."
        )}
      </p>
    );
  }

  if (token) {
    return (
      <form onSubmit={savePassword} className="space-y-5" noValidate>
        <label className="block">
          <span className="text-sm font-semibold text-ink">{t("Contraseña nueva", "New password")}</span>
          <input type="password" autoComplete="new-password" className={INPUT} value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-ink">{t("Repite la contraseña", "Repeat the password")}</span>
          <input type="password" autoComplete="new-password" className={INPUT} value={repeat} onChange={(e) => setRepeat(e.target.value)} />
        </label>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" disabled={busy} className={PRIMARY}>{busy ? t("Guardando…", "Saving…") : t("Guardar contraseña", "Save password")}</button>
          <button type="button" onClick={askAgain} className="text-sm font-semibold text-teal-800 underline">{t("Pedir otro enlace", "Ask for another link")}</button>
        </div>
      </form>
    );
  }

  return (
    <form onSubmit={sendLink} className="space-y-5" noValidate>
      <p className="text-base text-slate-700">{t("Escribe el correo de tu cuenta y te enviaremos un enlace.", "Enter your account email and we will send you a link.")}</p>
      <label className="block">
        <span className="text-sm font-semibold text-ink">{t("Correo electrónico", "Email")}</span>
        <input type="email" autoComplete="username" className={INPUT} value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={busy} className={PRIMARY}>{busy ? t("Enviando…", "Sending…") : t("Enviar enlace", "Send link")}</button>
        <Link href="/mi-espacio" className="text-sm font-semibold text-teal-800 underline">{t("Volver a iniciar sesión", "Back to sign in")}</Link>
      </div>
    </form>
  );
}
