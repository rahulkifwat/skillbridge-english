import { H2, PageHero, Prose, Section } from "@/components/ui/primitives";
import { getLocale } from "@/lib/locale";
import { PAGES } from "@/content/copy";

export default async function PrivacyPage() {
  const locale = await getLocale();
  const p = PAGES.privacy[locale];

  return (
    <>
      <PageHero title={p.title} intro={p.intro} />
      <Section>
        <H2>{p.notice}</H2>
        <Prose>{p.minors}</Prose>
        <p className="mt-6 text-base">
          <span className="font-semibold text-ink">{p.policyLink}</span>
          <span className="ml-2 rounded bg-amber-100 px-2 py-0.5 text-sm text-amber-900">
            {locale === "en" ? "Policy text pending" : "Texto de la política pendiente"}
          </span>
        </p>
        <p className="mt-6 text-sm text-slate-600">{p.legalRefs}</p>
      </Section>
    </>
  );
}
