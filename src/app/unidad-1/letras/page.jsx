import { PageHero, Prose, Section } from "@/components/ui/primitives";
import { getLocale } from "@/lib/locale";
import { LETTER_ROWS, PAGES } from "@/content/copy";

// Letter reference table, PDF page 114. Values are shown as printed in the PDF. The approval record for
// the IPA values is still blank in the content checklist, so they are not yet cleared for publication.
export default async function LettersPage() {
  const locale = await getLocale();
  const p = PAGES.letters[locale];

  return (
    <>
      <PageHero title={p.title} intro={p.intro} />
      <Section>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full text-left text-base">
            <caption className="sr-only">{p.title}</caption>
            <thead className="bg-slate-50 text-sm font-semibold text-ink">
              <tr>
                <th scope="col" className="px-4 py-3">{p.col.letter}</th>
                <th scope="col" className="px-4 py-3">{p.col.ipa}</th>
                <th scope="col" className="px-4 py-3">{p.col.word}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {LETTER_ROWS.map(([upper, lower, ipa, word]) => (
                <tr key={upper}>
                  <th scope="row" className="px-4 py-3 font-semibold text-ink">
                    {upper}
                    <span aria-hidden="true" className="ml-1 font-normal text-slate-500">{lower}</span>
                  </th>
                  <td className="px-4 py-3 font-mono text-slate-800">{ipa}</td>
                  <td className="px-4 py-3">{word}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Prose className="text-sm">{p.source}</Prose>
        <p className="mt-2 text-sm text-amber-900">{p.audio}</p>
      </Section>
    </>
  );
}
