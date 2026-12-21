import PasswordReset from "@/components/portal/PasswordReset";
import { Section } from "@/components/ui/primitives";
import { getLocale } from "@/lib/locale";

export const metadata = {
  title: "Recuperar contraseña · Reset password",
  robots: { index: false, follow: false },
};

export default async function PasswordResetPage() {
  const locale = await getLocale();
  return (
    <Section>
      <div className="mx-auto max-w-md space-y-6">
        <h1 className="text-3xl font-bold tracking-tight text-ink">{locale === "en" ? "Reset your password" : "Recupera tu contraseña"}</h1>
        <PasswordReset locale={locale} />
      </div>
    </Section>
  );
}
