import { PageHero, Section } from "@/components/ui/primitives";
import { getLocale } from "@/lib/locale";
import { PAGES } from "@/content/copy";

export default async function FaqPage() {
  const locale = await getLocale();
  const p = PAGES.faq[locale];

  return (
    <>
      <PageHero title={p.title} />
      <Section>
        <dl className="divide-y divide-slate-200">
          {p.items.map((item) => (
            <div key={item.q} className="py-6">
              <dt className="text-lg font-semibold text-ink">{item.q}</dt>
              <dd className="mt-2 max-w-3xl text-base leading-relaxed text-slate-700">{item.a}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
