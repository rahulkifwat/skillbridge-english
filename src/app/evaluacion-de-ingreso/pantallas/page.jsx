import { ButtonLink, H3, PageHero, Section } from "@/components/ui/primitives";
import { getLocale } from "@/lib/locale";
import { PAGES } from "@/content/copy";

export default async function PlacementScreensPage() {
  const locale = await getLocale();
  const p = PAGES.screens[locale];

  return (
    <>
      <PageHero title={p.title}>
        <ButtonLink href="/evaluacion-de-ingreso" variant="outline">{PAGES.placement[locale].title}</ButtonLink>
      </PageHero>
      <Section>
        <ol className="space-y-8">
          {p.sections.map((section) => (
            <li key={section.title} className="border-l-4 border-teal-600 pl-6">
              <H3>{section.title}</H3>
              <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-700">{section.text}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
