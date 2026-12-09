import Link from "next/link";
import { copyFor } from "@/lib/locale";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import MobileNav from "@/components/layout/MobileNav";

export default function Header({ locale }) {
  const t = copyFor(locale);

  return (
    <header className="sticky top-0 z-50 relative bg-ink text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0 rounded font-bold tracking-tight text-white">
          <span className="text-teal-300">Skill</span>Bridge
          <span className="ml-2 hidden text-sm font-medium text-white/80 sm:inline">English Academy</span>
        </Link>

        <nav aria-label={locale === "en" ? "Main" : "Principal"} className="ml-auto hidden flex-wrap items-center gap-x-4 gap-y-1 xl:flex">
          {t.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap py-1 text-[13px] font-medium text-white/80 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 xl:ml-4">
          <LanguageSwitcher locale={locale} />
          <MobileNav items={t.nav} label={locale === "en" ? "Menu" : "Menú"} openLabel={locale === "en" ? "Open menu" : "Abrir menú"} closeLabel={locale === "en" ? "Close menu" : "Cerrar menú"} />
        </div>
      </div>
    </header>
  );
}
