import PortalHeading from "@/components/portal/PortalHeading";
import StudentPlacement from "@/components/student/StudentPlacement";
import { getLocale } from "@/lib/locale";

export default async function MyPlacementPage() {
  const locale = await getLocale();
  const en = locale === "en";
  return (
    <>
      <PortalHeading
        title={en ? "My placement assessments" : "Mis evaluaciones de ubicación"}
        intro={en ? "Your results appear here after an evaluator reviews them." : "Tus resultados aparecen aquí después de que un evaluador los revise."}
      />
      <StudentPlacement locale={locale} />
    </>
  );
}
