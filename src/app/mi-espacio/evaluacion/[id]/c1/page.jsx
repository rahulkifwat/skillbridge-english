import C1Check from "@/components/student/C1Check";
import { PageHero, Section } from "@/components/ui/primitives";
import { getLocale } from "@/lib/locale";

export const metadata = {
  title: "Prueba avanzada · Advanced check",
  robots: { index: false, follow: false },
};

export default async function C1Page({ params }) {
  const { id } = await params;
  const locale = await getLocale();
  const en = locale === "en";
  return (
    <>
      <PageHero
        title={en ? "Advanced placement check" : "Prueba avanzada de ubicación"}
        intro={en ? "Only available when your evaluator opens it for your account." : "Solo disponible cuando tu evaluador la abra para tu cuenta."}
      />
      <Section>
        <C1Check id={id} locale={locale} />
      </Section>
    </>
  );
}
