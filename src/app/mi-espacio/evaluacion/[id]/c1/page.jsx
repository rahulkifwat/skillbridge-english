import C1Check from "@/components/student/C1Check";
import PortalHeading from "@/components/portal/PortalHeading";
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
      <PortalHeading
        title={en ? "Advanced placement check" : "Prueba avanzada de ubicación"}
        intro={en ? "Only available when your evaluator opens it for your account." : "Solo disponible cuando tu evaluador la abra para tu cuenta."}
      />
      <C1Check id={id} locale={locale} />
    </>
  );
}
