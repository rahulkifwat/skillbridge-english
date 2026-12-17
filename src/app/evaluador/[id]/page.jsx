import EvaluatorReview from "@/components/evaluator/EvaluatorReview";

export const metadata = {
  title: "Revisión de evaluación · Placement review",
  robots: { index: false, follow: false },
};

export default async function EvaluatorReviewPage({ params }) {
  const { id } = await params;
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <EvaluatorReview id={id} />
    </div>
  );
}
