import ModuleDictation from "@/components/sample/ModuleDictation";
import ModuleListening from "@/components/sample/ModuleListening";
import ModulePractice from "@/components/sample/ModulePractice";
import ModuleVocabulary from "@/components/sample/ModuleVocabulary";
import { MODULES, TOTAL_MINUTES } from "@/lib/sampleWorkbook";

// The four modules of the free sample lesson, in the order of the full spec.
const COMPONENTS = {
  "modulo-01": ModuleListening,
  "modulo-02": ModuleVocabulary,
  "modulo-03": ModuleDictation,
  "modulo-04": ModulePractice,
};

const NAV_LABELS = [
  "Entrenamiento auditivo",
  "Vocabulario visual",
  "Escucha y escribe",
  "Encuentra el mismo sonido",
];

export default function SampleWorkbook() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-2xl bg-ink p-6 text-white sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-300">Práctica interactiva</p>
          <p className="mt-1 text-lg font-bold">Duración aproximada: {TOTAL_MINUTES} minutos</p>
        </div>
        <nav aria-label="Módulos de la clase de muestra">
          <ol className="flex flex-wrap gap-2">
            {MODULES.map((module, index) => (
              <li key={module.id}>
                <a href={`#${module.id}`} className="inline-flex rounded-lg border border-white/30 px-3 py-2 text-sm font-semibold text-white hover:bg-white/10">
                  {module.n}. {NAV_LABELS[index]}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      {MODULES.map((module) => {
        const Module = COMPONENTS[module.id];
        return <Module key={module.id} module={module} />;
      })}
    </div>
  );
}
