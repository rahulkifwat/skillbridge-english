import Image from "next/image";
import ContactForm from "@/components/forms/ContactForm";
import { PageHero, Prose, Section } from "@/components/ui/primitives";
import { getLocale } from "@/lib/locale";
import { PAGES } from "@/content/copy";

// Academy WhatsApp line: +57 321 233 0170 (digits only, country code first).
const WHATSAPP_NUMBER = "573212330170";

export default async function ContactPage() {
  const locale = await getLocale();
  const p = PAGES.contact[locale];

  return (
    <>
      <PageHero title={p.title} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <Prose className="mt-0 text-lg">{p.intro}</Prose>
            <div className="mt-8">
              <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-slate-100">
                <Image
                  src="/media/Contact_us_student_support.jpg"
                  alt={p.image}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="mt-8 space-y-3">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700 sm:w-auto"
              >
                {p.whatsapp}
              </a>
              <p className="text-base font-semibold text-ink">{p.responseTime}</p>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <ContactForm copy={p} locale={locale} />
          </div>
        </div>
      </Section>
    </>
  );
}
