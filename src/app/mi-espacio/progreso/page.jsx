import PortalHeading from "@/components/portal/PortalHeading";
import ProgressPanel from "@/components/portal/ProgressPanel";
import { getLocale } from "@/lib/locale";

export default async function ProgressPage() {
  const locale = await getLocale();
  const en = locale === "en";
  return (
    <>
      <PortalHeading
        title={en ? "Progress and mastery" : "Progreso y dominio"}
      />
      <ProgressPanel locale={locale} />
    </>
  );
}
