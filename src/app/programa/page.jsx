import { ButtonLink, Card, H2, H3, PageHero, Prose, Section } from "@/components/ui/primitives";
import { copyFor, getLocale } from "@/lib/locale";
import { PAGES, UNIT_1_LESSONS } from "@/content/copy";

export default async function ProgramPage() {
  const locale = await getLocale();
  const t = copyFor(locale);
  const p = PAGES.program[locale];

  return (
    <>
      <PageHero title={p.title}>
        <ButtonLink href="/evaluacion-de-ingreso">{p.cta}</ButtonLink>
        <ButtonLink href="/clase-de-muestra" variant="outline">{t.sampleButton}</ButtonLink>
      </PageHero>

      <Section>
        <H2>{p.pathwayTitle}</H2>
        <Prose>{p.pathway}</Prose>
        <div className="mt-10">
          <H3>{p.levelTitle}</H3>
          <Prose>{p.level}</Prose>
        </div>
      </Section>

      <Section tone="soft">
        <H2>{p.roadmapTitle}</H2>
        {/* Four stages in a row on wide screens, stacked on small screens. */}
        <ol className="mt-8 grid gap-4 md:grid-cols-4">
          {p.roadmap.map((stage, index) => (
            <li key={stage.range} className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">{stage.range}</p>
              <p className="mt-2 text-2xl font-bold text-ink">{stage.level}</p>
              <p className="mt-1 text-base font-medium text-slate-700">{stage.name}</p>
              <span className="absolute right-4 top-4 text-sm font-semibold text-slate-400">{index + 1}/4</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <H3>{p.doTitle}</H3>
            <Prose>{p.do}</Prose>
          </Card>
          <Card>
            <H3>{p.assessTitle}</H3>
            <Prose>{p.assess}</Prose>
            <p className="mt-4 text-base leading-relaxed text-slate-700">{p.liveNote}</p>
          </Card>
        </div>
      </Section>

      <Section tone="soft">
        <H2>{locale === "en" ? "Unit 1" : "Unidad 1"}</H2>
        <Prose>
          {locale === "en"
            ? "Unit 1 starts with the alphabet. It has eight lessons, each with three classes of 30 minutes."
            : "La unidad 1 comienza con el alfabeto. Tiene ocho lecciones, y cada lección tiene tres clases de 30 minutos."}
        </Prose>
        <div className="mt-6">
          <ButtonLink href="/unidad-1">{p.openUnit1}</ButtonLink>
        </div>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2">
          {UNIT_1_LESSONS.map((lesson) => (
            <li key={lesson.n} className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-base text-ink">
              <span className="font-semibold">{String(lesson.n).padStart(2, "0")}.</span> {lesson[locale]}
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-ink p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-xl font-bold">{p.barTitle}</p>
            <p className="mt-1 text-base text-white/85">{p.barText}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/evaluacion-de-ingreso" variant="outline">{p.barPlacement}</ButtonLink>
            <ButtonLink href="/contacto">{p.barEnroll}</ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
