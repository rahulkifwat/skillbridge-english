import { PageHero, Prose, Section } from "@/components/ui/primitives";
import { getLocale } from "@/lib/locale";
import { PAGES } from "@/content/copy";

// The PDF links to Terms of Use from the footer but does not include the text. The page says so.
export default async function TermsPage() {
  const locale = await getLocale();
  const p = PAGES.terms[locale];

  return (
    <>
      <PageHero title={p.title} />
      <Section>
        <Prose>{p.pending}</Prose>
      </Section>
    </>
  );
}
