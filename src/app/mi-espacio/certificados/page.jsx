import PortalHeading from "@/components/portal/PortalHeading";
import Certificates from "@/components/portal/Certificates";
import { getLocale } from "@/lib/locale";

export default async function CertificatesPage() {
  const locale = await getLocale();
  const en = locale === "en";
  return (
    <>
      <PortalHeading
        title={en ? "Certificates" : "Certificados"}
      />
      <Certificates locale={locale} />
    </>
  );
}
