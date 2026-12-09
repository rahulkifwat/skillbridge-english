import PartnerForm from "@/components/forms/PartnerForm";
import { H2, H3, PageHero, Prose, Section } from "@/components/ui/primitives";
import { getLocale } from "@/lib/locale";
import { PAGES } from "@/content/copy";

export default async function PartnersPage() {
  const locale = await getLocale();
  const p = PAGES.partners[locale];

  return (
    <>
      <PageHero title={p.title} intro={p.intro} />
      <Section>
        <H3>{p.benefitsTitle}</H3>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base text-slate-700">
          {p.benefits.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </ul>
      </Section>
      <Section tone="soft">
        <H2>{p.cta}</H2>
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <PartnerForm copy={p} />
        </div>
      </Section>
    </>
  );
}
