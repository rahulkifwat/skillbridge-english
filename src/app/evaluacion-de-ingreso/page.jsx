import Image from "next/image";
import { ButtonLink, Card, H2, Prose, Section, Steps } from "@/components/ui/primitives";
import { copyFor, getLocale } from "@/lib/locale";
import { PAGES } from "@/content/copy";

export default async function PlacementPage() {
  const locale = await getLocale();
  const t = copyFor(locale);
  const p = PAGES.placement[locale];

  return (
    <>
      <section className="bg-ink py-12 text-white sm:py-16">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-300">{p.title}</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{p.headline}</h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">{p.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/mi-espacio">{p.cta}</ButtonLink>
              <ButtonLink href="/evaluacion-de-ingreso/pantallas" variant="outline">{p.screensLink}</ButtonLink>
              <ButtonLink href="/evaluacion-de-ingreso/examen" variant="outline">Comenzar la evaluación / Start the assessment</ButtonLink>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white/5">
            <Image
              src="/media/Student_practicing_English_with_headphones.png"
              alt={p.heroImage}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <Section>
        <Steps
          items={[
            { title: p.step1Title.replace(/^Paso 1\. |^Step 1\. /, ""), text: p.step1 },
            { title: p.step2Title.replace(/^Paso 2\. |^Step 2\. /, ""), text: p.step2 },
          ]}
        />
        <p className="mt-6 rounded-lg bg-teal-50 px-4 py-3 text-base text-teal-900">{p.readiness}</p>
      </Section>

      <Section tone="soft">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <H2 className="text-xl sm:text-2xl">{p.feeTitle}</H2>
            <Prose>{p.feeText}</Prose>
          </Card>
          <Card>
            <p className="text-base leading-relaxed text-slate-700">{p.directBeginner}</p>
          </Card>
        </div>
      </Section>

      <Section tone="brand">
        <H2>{p.resultTitle}</H2>
        <Prose>{p.result}</Prose>
        <div className="mt-6">
          <ButtonLink href="/mi-espacio">{p.resultCta}</ButtonLink>
        </div>
      </Section>
    </>
  );
}
