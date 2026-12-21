import { notFound } from "next/navigation";
import PortalHeading from "@/components/portal/PortalHeading";
import Unit1Capstone from "@/components/unit1/Unit1Capstone";
import Unit1Lesson from "@/components/unit1/Unit1Lesson";
import { UNIT1 } from "@/content/unit1";
import { getLocale } from "@/lib/locale";

export default async function Unit1LessonPage({ params }) {
  const { id } = await params;
  const locale = await getLocale();
  const en = locale === "en";

  if (id === "capstone") {
    return (
      <>
        <PortalHeading
          title={en ? "Final simulation · Registration Desk" : "Simulación final · Registration Desk"}
          intro={en ? "Eight turns at a registration desk. Reply to each one, then check your score." : "Ocho turnos en una mesa de inscripción. Responde cada uno y luego revisa tu puntaje."}
        />
        <Unit1Capstone capstone={UNIT1.capstone} videoSlot={UNIT1.capstoneVideoSlot} locale={locale} />
      </>
    );
  }

  const index = UNIT1.lessons.findIndex((lesson) => lesson.id === id);
  if (index < 0) notFound();
  const lesson = UNIT1.lessons[index];

  return (
    <>
      <PortalHeading eyebrow={`${en ? "Lesson" : "Lección"} ${lesson.number} · ${UNIT1.cefr}`} title={lesson.title} intro={lesson.goal} />
      <Unit1Lesson key={lesson.id} lesson={lesson} nextId={UNIT1.lessons[index + 1]?.id} locale={locale} />
    </>
  );
}
