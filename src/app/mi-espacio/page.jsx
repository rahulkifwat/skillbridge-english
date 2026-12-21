import PortalHeading from "@/components/portal/PortalHeading";
import MyCourses from "@/components/portal/MyCourses";
import { PAGES } from "@/content/copy";
import { UNIT_SUMMARIES } from "@/content/units";
import { getLocale } from "@/lib/locale";

export default async function MySpacePage() {
  const locale = await getLocale();
  const en = locale === "en";
  return (
    <>
      <PortalHeading
        title={en ? "My courses" : "Mis cursos"}
      />
      <MyCourses locale={locale} stages={PAGES.program[locale].roadmap} units={UNIT_SUMMARIES} />
    </>
  );
}
