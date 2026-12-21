"use client";

import { usePortal } from "@/components/portal/PortalShell";

// The academy has not defined a certificate yet, so this reports what the student has passed and nothing more.
export default function Certificates({ locale }) {
  const t = (es, en) => (locale === "en" ? en : es);
  const { progress } = usePortal();

  if (!progress.passedAt) {
    return (
      <p className="text-base text-slate-700">
        {t("Aún no has aprobado ninguna unidad. Aquí verás las unidades que apruebes.", "You have not passed a unit yet. The units you pass will appear here.")}
      </p>
    );
  }

  const date = new Date(progress.passedAt).toLocaleDateString(locale === "en" ? "en-US" : "es-CO", { dateStyle: "long" });
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-lg font-semibold text-ink">{t("Unidad 1 aprobada", "Unit 1 passed")}</p>
      <p className="mt-1 text-base text-slate-700">{date} · {progress.unitScore} / 100</p>
      <p className="mt-3 text-sm text-slate-600">{t("La descarga del certificado aún no está disponible.", "Certificate download is not available yet.")}</p>
    </div>
  );
}
