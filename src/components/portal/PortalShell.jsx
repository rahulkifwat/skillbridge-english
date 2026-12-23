"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AuthForm from "@/components/portal/AuthForm";
import { SpeedToggle } from "@/components/course/SpeakButton";
import { currentUser, logout, PlacementApiError } from "@/lib/placementApi";
import { courseProgress, currentLessonHref } from "@/lib/courseApi";

const PortalContext = createContext(null);

// { user, progress, setProgress }. progress is the course record returned by the backend.
export function usePortal() {
  return useContext(PortalContext);
}

// Every My Space page renders inside this shell: sign-in first, then the student menu beside the page.
export default function PortalShell({ locale, children }) {
  const t = (es, en) => (locale === "en" ? en : es);
  const pathname = usePathname();
  const [state, setState] = useState("loading"); // loading | signedOut | error | ready
  const [user, setUser] = useState(null);
  const [progress, setProgress] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [signOutFailed, setSignOutFailed] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([currentUser(), courseProgress()])
      .then(([account, course]) => {
        if (!active) return;
        setUser(account.user);
        setProgress(course.progress);
        setState("ready");
      })
      .catch((caught) => {
        if (active) setState(caught instanceof PlacementApiError && caught.status === 401 ? "signedOut" : "error");
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  function reload() {
    setState("loading");
    setReloadKey((key) => key + 1);
  }

  async function signOut() {
    setSignOutFailed(false);
    try {
      await logout();
    } catch {
      // The session cookie is still there, so do not pretend the student is signed out.
      setSignOutFailed(true);
      return;
    }
    setUser(null);
    setProgress(null);
    setState("signedOut");
  }

  if (state === "loading") {
    return <p role="status" className="text-base text-slate-600">{t("Cargando…", "Loading…")}</p>;
  }

  if (state === "error") {
    return (
      <div role="alert" className="flex flex-wrap items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-base text-red-900">
        {t("No pudimos cargar Mi espacio.", "We could not load My Space.")}
        <button type="button" onClick={reload} className="font-semibold underline">{t("Reintentar", "Retry")}</button>
      </div>
    );
  }

  if (state === "signedOut") {
    return (
      <div className="space-y-6">
        <h1 className="text-center text-3xl font-bold tracking-tight text-ink">{t("Mi espacio", "My Space")}</h1>
        <AuthForm t={t} onSignedIn={reload} />
      </div>
    );
  }

  const inUnit = /^\/mi-espacio\/unidad-\d+$/.test(pathname);
  const inLesson = /^\/mi-espacio\/unidad-\d+\//.test(pathname);
  const links = [
    { href: "/mi-espacio", label: t("Mis cursos", "My courses"), active: pathname === "/mi-espacio" || inUnit },
    { href: currentLessonHref(progress), label: t("Lección actual", "Current lesson"), active: inLesson },
    { href: "/mi-espacio/progreso", label: t("Progreso y dominio", "Progress and mastery") },
    { href: "/mi-espacio/evaluacion", label: t("Mis evaluaciones", "My assessments"), active: pathname.startsWith("/mi-espacio/evaluacion") },
    { href: "/mi-espacio/horario", label: t("Horario", "Schedule") },
    { href: "/mi-espacio/certificados", label: t("Certificados", "Certificates") },
  ];

  return (
    <PortalContext.Provider value={{ user, progress, setProgress }}>
      <div className="grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div>
            <p className="break-words text-base font-semibold text-ink">{user.fullName}</p>
            {progress.fullAccess && <p className="text-sm text-teal-800">{t("Dirección · acceso completo", "Director · full access")}</p>}
          </div>
          <nav aria-label={t("Menú del estudiante", "Student menu")}>
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {links.map((link) => {
                const active = link.active ?? pathname === link.href;
                return (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-lg px-4 py-3 text-sm font-semibold ${active ? "bg-teal-700 text-white" : "bg-slate-100 text-ink hover:bg-slate-200 lg:bg-transparent"}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <SpeedToggle t={t} />
          <button type="button" onClick={signOut} className="px-4 py-2 text-sm font-semibold text-teal-800 underline">
            {t("Cerrar sesión", "Sign out")}
          </button>
          {signOutFailed && <p role="alert" className="text-sm text-red-700">{t("No pudimos cerrar la sesión. Intenta de nuevo.", "We could not sign you out. Please try again.")}</p>}
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </PortalContext.Provider>
  );
}
