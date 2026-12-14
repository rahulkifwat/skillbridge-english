import { ButtonLink, Card, H2, H3, ImageSlot, PageHero, Prose, Section } from "@/components/ui/primitives";
import { copyFor, getLocale } from "@/lib/locale";
import { PAGES } from "@/content/copy";

export default async function AboutPage() {
  const locale = await getLocale();
  const t = copyFor(locale);
  const p = PAGES.about[locale];

  return (
    <>
      <PageHero title={p.title} />
      <Section>
        <H3>{p.missionTitle}</H3>
        <Prose>{p.mission}</Prose>
        <div className="mt-10">
          <H3>{p.approachTitle}</H3>
          <Prose>{p.approach}</Prose>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {p.valueCards.map((value) => (
            <li key={value} className="rounded-2xl border-2 border-teal-600/30 bg-white p-6 text-base font-semibold text-ink">
              {value}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="soft">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <ImageSlot
            label={p.portrait}
            pendingLabel={t.pendingPhoto.label}
            pendingText={t.pendingPhoto.text}
            className="min-h-72"
          />
          <div>
            <H2>{p.directorTitle}</H2>
            <Prose>{p.director}</Prose>
            <Card className="mt-6">
              <p className="text-base leading-relaxed text-slate-700">{p.bioPending}</p>
            </Card>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/evaluacion-de-ingreso">{p.ctaPlacement}</ButtonLink>
          <ButtonLink href="/programa" variant="dark">{p.cta}</ButtonLink>
        </div>
      </Section>
    </>
  );
}
