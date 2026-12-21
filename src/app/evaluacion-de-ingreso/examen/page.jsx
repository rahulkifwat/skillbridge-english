import PlacementExam from "@/components/placement/PlacementExam";
import { PageHero, Section } from "@/components/ui/primitives";
import { PAGES } from "@/content/copy";

export const metadata = {
  title: "Evaluación de ubicación · Placement assessment",
};

export default function PlacementExamPage() {
  return (
    <>
      <PageHero
        title="Evaluación de ubicación / Placement assessment"
        intro="Puntaje de 100 puntos. Tu resultado lo revisa un evaluador antes de asignarte una unidad. / 100-point assessment. A human evaluator reviews your result before assigning a unit."
      />
      <Section>
        <PlacementExam fee={{ es: PAGES.placement.es.feeText, en: PAGES.placement.en.feeText }} />
      </Section>
    </>
  );
}
