import { ButtonLink, H2, PageHero, Prose, Section, Steps } from "@/components/ui/primitives";
import { getLocale } from "@/lib/locale";
import { PAGES } from "@/content/copy";

export default async function PlacementPage() {
  const locale = await getLocale();
  const p = PAGES.placement[locale];

  return (
    <>
      <PageHero eyebrow={p.title} title={p.headline} intro={p.intro}>
        <ButtonLink href="/mi-espacio">{p.cta}</ButtonLink>
        <ButtonLink href="/evaluacion-de-ingreso/pantallas" variant="outline">{p.screensLink}</ButtonLink>
      </PageHero>

      <Section>
        <Steps
          items={[
            { title: p.step1Title.replace(/^Paso 1\. |^Step 1\. /, ""), text: p.step1 },
            { title: p.step2Title.replace(/^Paso 2\. |^Step 2\. /, ""), text: p.step2 },
          ]}
        />
      </Section>

      <Section tone="brand">
        <H2>{p.resultTitle}</H2>
        <Prose>{p.result}</Prose>
      </Section>
    </>
  );
}
