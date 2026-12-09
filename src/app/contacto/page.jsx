import ContactForm from "@/components/forms/ContactForm";
import { PageHero, Prose, Section } from "@/components/ui/primitives";
import { getLocale } from "@/lib/locale";
import { PAGES } from "@/content/copy";

export default async function ContactPage() {
  const locale = await getLocale();
  const p = PAGES.contact[locale];

  return (
    <>
      <PageHero title={p.title} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <Prose className="mt-0 text-lg">{p.intro}</Prose>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <ContactForm copy={p} locale={locale} />
          </div>
        </div>
      </Section>
    </>
  );
}
