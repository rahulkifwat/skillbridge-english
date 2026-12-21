import PortalHeading from "@/components/portal/PortalHeading";
import Link from "next/link";
import { getLocale } from "@/lib/locale";

export default async function SchedulePage() {
  const locale = await getLocale();
  const en = locale === "en";
  return (
    <>
      <PortalHeading
        title={en ? "Schedule" : "Horario"}
      />
      <p className="max-w-3xl text-base text-slate-700">
        {en
          ? "There are no scheduled classes on your account. The Unit 1 lessons are available at any time."
          : "No hay clases programadas en tu cuenta. Las lecciones de la Unidad 1 están disponibles a cualquier hora."}
      </p>
      <Link href="/contacto" className="mt-4 inline-block font-semibold text-teal-800 underline">
        {en ? "Ask the academy about class times" : "Consultar horarios con la academia"}
      </Link>
    </>
  );
}
