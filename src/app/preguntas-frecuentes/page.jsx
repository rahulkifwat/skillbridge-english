import Image from "next/image";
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
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-start">
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-slate-100">
            <Image
              src="/media/Interactive_avatar_conversation_preview.png"
              alt={p.advisorImage}
              fill
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="object-cover"
            />
          </div>
          <ul className="space-y-4">
            {p.items.map((item) => (
              <li key={item.q}>
                <details className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm open:border-teal-600/40">
                  <summary className="cursor-pointer text-lg font-semibold text-ink">{item.q}</summary>
                  {item.a ? (
                    <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-700">{item.a}</p>
                  ) : (
                    <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">{p.answerPending}</p>
                  )}
                </details>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
