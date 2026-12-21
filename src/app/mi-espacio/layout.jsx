import PortalShell from "@/components/portal/PortalShell";
import { Section } from "@/components/ui/primitives";
import { getLocale } from "@/lib/locale";

export const metadata = {
  title: "Mi espacio · My Space",
  robots: { index: false, follow: false },
};

export default async function MySpaceLayout({ children }) {
  const locale = await getLocale();
  return (
    <Section>
      <PortalShell locale={locale}>{children}</PortalShell>
    </Section>
  );
}
