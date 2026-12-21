import Image from "next/image";
import { ButtonLink, Card, H2, H3, Prose, Section } from "@/components/ui/primitives";
import { getLocale } from "@/lib/locale";
import { PAGES } from "@/content/copy";

export default async function PricingPage() {
  const locale = await getLocale();
  const p = PAGES.pricing[locale];

  const actions = (
    <div className="flex flex-wrap gap-3">
      <ButtonLink href="/contacto">{p.enrollCta}</ButtonLink>
      <ButtonLink href="/evaluacion-de-ingreso/examen" variant="outline">{p.assessCta}</ButtonLink>
    </div>
  );

  return (
    <>
      <section className="bg-ink py-12 text-white sm:py-16">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:px-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{p.title}</h1>
            <p className="mt-4 text-3xl font-bold text-teal-300">{p.price}</p>
            <p className="mt-2 text-base text-white/85">{p.priceNote} {p.noEnrollmentFee}</p>
            <div className="mt-8">{actions}</div>
          </div>
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-white/5">
            <Image
              src="/media/Student_practicing_English_with_headphones.png"
              alt={p.photo}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <H3>{p.includedTitle}</H3>
            <Prose>{p.included}</Prose>
          </Card>
          <Card>
            <H3>{p.ruleTitle}</H3>
            <Prose>{p.rule}</Prose>
          </Card>
        </div>
        <div className="mt-6">
          <Card>
            <H3>{p.activationTitle}</H3>
            <Prose>{p.activation}</Prose>
          </Card>
        </div>
      </Section>

      <Section tone="soft">
        <H2>{p.methodsTitle}</H2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {p.methods.map((method) => (
            <li key={method} className="flex min-h-20 items-center justify-center rounded-2xl border-2 border-teal-600/30 bg-white px-4 py-4 text-center text-base font-semibold text-ink shadow-sm">
              {method}
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <H2>{p.avatarsTitle}</H2>
        <Prose>{p.avatars}</Prose>
        <div className="mt-10">{actions}</div>
      </Section>
    </>
  );
}
