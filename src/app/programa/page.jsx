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
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <H3>{p.doTitle}</H3>
            <Prose>{p.do}</Prose>
          </Card>
          <Card>
            <H3>{p.assessTitle}</H3>
            <Prose>{p.assess}</Prose>
          </Card>
        </div>
      </Section>

      <Section>
        <H2>{locale === "en" ? "Unit 1" : "Unidad 1"}</H2>
        <Prose>
          {locale === "en"
            ? "Unit 1 starts with the alphabet. It has eight lessons, each with three classes of 30 minutes."
            : "La unidad 1 comienza con el alfabeto. Tiene ocho lecciones, y cada lección tiene tres clases de 30 minutos."}
        </Prose>
        <div className="mt-6">
          <ButtonLink href="/unidad-1" variant="dark">{locale === "en" ? "Open Unit 1" : "Abrir la unidad 1"}</ButtonLink>
        </div>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2">
          {UNIT_1_LESSONS.map((lesson) => (
            <li key={lesson.n} className="rounded-lg border border-slate-200 px-4 py-3 text-base text-ink">
              <span className="font-semibold">{String(lesson.n).padStart(2, "0")}.</span> {lesson[locale]}
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
