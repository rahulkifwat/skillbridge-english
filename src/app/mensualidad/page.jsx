import { ButtonLink, Card, H2, H3, PageHero, Prose, Section } from "@/components/ui/primitives";
import { getLocale } from "@/lib/locale";
import { PAGES } from "@/content/copy";

export default async function PricingPage() {
  const locale = await getLocale();
  const p = PAGES.pricing[locale];

  return (
    <>
      <PageHero title={p.title}>
        <ButtonLink href="/contacto">{p.cta}</ButtonLink>
      </PageHero>

      <Section>
        <Card className="max-w-xl">
          <p className="text-3xl font-bold text-ink">{p.price}</p>
          <p className="mt-2 text-base text-slate-700">{p.priceNote}</p>
        </Card>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Card>
            <H3>{p.includedTitle}</H3>
            <Prose>{p.included}</Prose>
          </Card>
          <Card>
            <H3>{p.activationTitle}</H3>
            <Prose>{p.activation}</Prose>
          </Card>
        </div>
      </Section>

      <Section tone="soft">
        <H2>{p.methodsTitle}</H2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {p.methods.map((method) => (
            <li key={method} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-ink">
              {method}
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <H2>{p.avatarsTitle}</H2>
        <Prose>{p.avatars}</Prose>
      </Section>
    </>
  );
}
