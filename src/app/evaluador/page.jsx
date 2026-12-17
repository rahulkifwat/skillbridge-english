import EvaluatorList from "@/components/evaluator/EvaluatorList";

export const metadata = {
  title: "Evaluadores · Placement reviews",
  robots: { index: false, follow: false },
};

export default function EvaluatorPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10">
      <h1 className="text-2xl font-semibold text-ink">Evaluaciones de ubicación / Placement assessments</h1>
      <EvaluatorList />
    </div>
  );
}
