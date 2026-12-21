import { notFound } from "next/navigation";
import PortalHeading from "@/components/portal/PortalHeading";
import UnitOverview from "@/components/course/UnitOverview";
import { UNITS } from "@/content/units";
import { getLocale } from "@/lib/locale";

// /mi-espacio/unidad-1, /mi-espacio/unidad-2, ...
export default async function UnitPage({ params }) {
  const { unit: slug } = await params;
  const unit = UNITS.find((item) => `unidad-${item.number}` === slug);
  if (!unit) notFound();
  const locale = await getLocale();
  const en = locale === "en";
  return (
    <>
      <PortalHeading
        title={`${en ? "Unit" : "Unidad"} ${unit.number} · ${unit.name[locale]}`}
        intro={en ? "Eight lessons and a final simulation. Practice at your own pace." : "Ocho lecciones y una simulación final. Practica a tu ritmo."}
      />
      <UnitOverview unit={unit} locale={locale} />
    </>
  );
}
