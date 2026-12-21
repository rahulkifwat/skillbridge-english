import PortalHeading from "@/components/portal/PortalHeading";
import Unit1Overview from "@/components/unit1/Unit1Overview";
import { getLocale } from "@/lib/locale";

export default async function Unit1Page() {
  const locale = await getLocale();
  const en = locale === "en";
  return (
    <>
      <PortalHeading
        title={en ? "Unit 1 · Foundations" : "Unidad 1 · Fundamentos"}
        intro={en ? "Eight lessons and a final simulation. Practice at your own pace." : "Ocho lecciones y una simulación final. Practica a tu ritmo."}
      />
      <Unit1Overview locale={locale} />
    </>
  );
}
