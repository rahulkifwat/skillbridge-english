import { ButtonLink, H2, H3, PageHero, Prose, Section } from "@/components/ui/primitives";
import { getLocale } from "@/lib/locale";
import { PAGES } from "@/content/copy";

export default async function AboutPage() {
  const locale = await getLocale();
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
      </Section>
      <Section tone="soft">
        <H2>{p.directorTitle}</H2>
        <Prose>{p.director}</Prose>
        <div className="mt-6">
          <ButtonLink href="/programa">{p.cta}</ButtonLink>
        </div>
      </Section>
    </>
  );
}
