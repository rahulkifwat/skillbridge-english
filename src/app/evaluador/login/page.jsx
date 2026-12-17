import EvaluatorLogin from "@/components/evaluator/EvaluatorLogin";

export const metadata = {
  title: "Acceso de evaluadores · Evaluator sign in",
  robots: { index: false, follow: false },
};

export default function EvaluatorLoginPage() {
  return (
    <div className="px-4 py-16">
      <EvaluatorLogin />
    </div>
  );
}
