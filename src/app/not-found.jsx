import { ButtonLink, PageHero, Section } from "@/components/ui/primitives";
import { getLocale } from "@/lib/locale";
import { PAGES } from "@/content/copy";

export default async function NotFound() {
  const locale = await getLocale();
  const p = PAGES.notFound[locale];

  return (
    <>
      <PageHero title={p.title} intro={p.text}>
        <ButtonLink href="/">{p.cta}</ButtonLink>
      </PageHero>
      <Section />
    </>
  );
}
