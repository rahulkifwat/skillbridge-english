import StudentPlacement from "@/components/student/StudentPlacement";
import { PageHero, Section } from "@/components/ui/primitives";
import { getLocale } from "@/lib/locale";

export const metadata = {
  title: "Mis evaluaciones · My assessments",
  robots: { index: false, follow: false },
};

export default async function MyPlacementPage() {
  const locale = await getLocale();
  const en = locale === "en";
  return (
    <>
      <PageHero
        title={en ? "My placement assessments" : "Mis evaluaciones de ubicación"}
        intro={en ? "Your results appear here after an evaluator reviews them." : "Tus resultados aparecen aquí después de que un evaluador los revise."}
      />
      <Section>
        <StudentPlacement locale={locale} />
      </Section>
    </>
  );
}
