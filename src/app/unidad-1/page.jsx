import { ButtonLink, Card, H2, H3, PageHero, PendingVideo, Prose, Section } from "@/components/ui/primitives";
import { copyFor, getLocale } from "@/lib/locale";
import { PAGES, UNIT_1_LESSONS } from "@/content/copy";

// Unit 1 landing page: the notebook introduction and the lesson list (PDF pages 18 and the unit map).
// Lesson pages and the restricted unit-evaluation material are not part of this page.
export default async function Unit1Page() {
  const locale = await getLocale();
  const t = copyFor(locale);
  const u = PAGES.unit1[locale];

  return (
    <>
      <PageHero eyebrow={u.level} title={u.title} intro={u.goal}>
        <ButtonLink href="/unidad-1/letras">{u.lettersLink}</ButtonLink>
      </PageHero>

      <Section>
        <H2>{u.howTitle}</H2>
        <Prose>{u.how}</Prose>
      </Section>

      <Section tone="soft">
        <PendingVideo title={u.directorTitle} pendingLabel={t.pendingVideo} pendingText={u.directorText} />
      </Section>

      <Section>
        <H2>{u.lessonsTitle}</H2>
        <ol className="mt-8 grid gap-4 md:grid-cols-2">
          {UNIT_1_LESSONS.map((lesson) => (
            <li key={lesson.n}>
              <Card>
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                  {locale === "en" ? "Lesson" : "Lección"} {String(lesson.n).padStart(2, "0")} · {u.classes}
                </p>
                <H3 className="mt-1">{lesson[locale]}</H3>
                <p className="mt-2 text-sm text-slate-600">
                  {locale === "en" ? "Notebook page" : "Página del cuaderno"} {lesson.page}
                </p>
              </Card>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
