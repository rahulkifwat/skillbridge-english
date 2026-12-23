import { notFound } from "next/navigation";
import PortalHeading from "@/components/portal/PortalHeading";
import UnitCapstone from "@/components/course/UnitCapstone";
import UnitLesson from "@/components/course/UnitLesson";
import { UNITS } from "@/content/units";
import { UNIT_VISUALS } from "@/content/visuals";
import { getLocale } from "@/lib/locale";

export default async function UnitLessonPage({ params }) {
  const { unit: slug, id } = await params;
  const unit = UNITS.find((item) => `unidad-${item.number}` === slug);
  if (!unit) notFound();
  const locale = await getLocale();
  const en = locale === "en";
  const unitLabel = `${en ? "Unit" : "Unidad"} ${unit.number}`;

  if (id === "capstone") {
    return (
      <>
        <PortalHeading eyebrow={`${unitLabel} · ${unit.cefr}`} title={unit.capstone.title[locale]} />
        <UnitCapstone key={unit.number} unit={unit.number} capstone={unit.capstone} videoSlot={unit.capstoneVideoSlot} locale={locale} />
      </>
    );
  }

  const index = unit.lessons.findIndex((lesson) => lesson.id === id);
  if (index < 0) notFound();
  const lesson = unit.lessons[index];

  return (
    <>
      <PortalHeading eyebrow={`${unitLabel} · ${en ? "Lesson" : "Lección"} ${lesson.number} · ${unit.cefr}`} title={lesson.title} intro={lesson.goal[locale]} />
      <UnitLesson key={lesson.id} unit={unit.number} lesson={lesson} visual={UNIT_VISUALS[unit.number]?.[lesson.id]} nextId={unit.lessons[index + 1]?.id} locale={locale} />
    </>
  );
}
