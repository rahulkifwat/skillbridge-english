import Image from "next/image";
import PartnerForm from "@/components/forms/PartnerForm";
import { H2, H3, Section } from "@/components/ui/primitives";
import { getLocale } from "@/lib/locale";
import { PAGES } from "@/content/copy";

export default async function PartnersPage() {
  const locale = await getLocale();
  const p = PAGES.partners[locale];

  return (
    <>
      <section className="bg-ink py-12 text-white sm:py-16">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:px-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{p.title}</h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">{p.intro}</p>
            <div className="mt-8">
              <a
                href="/SkillBridge_Institutional_Brochure.pdf"
                download
                className="inline-flex w-full items-center justify-center rounded-lg bg-white px-5 py-3 text-sm font-semibold text-ink hover:bg-slate-100 sm:w-auto"
              >
                {p.brochure}
              </a>
            </div>
          </div>
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-white/5">
            <Image
              src="/media/Student_support_editorial.jpg"
              alt={p.heroImage}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <Section>
        <H3>{p.benefitsTitle}</H3>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {p.benefits.map((benefit) => (
            <li key={benefit} className="rounded-2xl border-2 border-teal-600/30 bg-white p-6 text-base font-semibold leading-snug text-ink shadow-sm">
              {benefit}
            </li>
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
