import Link from "next/link";
import { copyFor } from "@/lib/locale";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import MobileNav from "@/components/layout/MobileNav";

export default function Header({ locale }) {
  const t = copyFor(locale);

  return (
    <header className="sticky top-0 z-50 bg-ink text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0 rounded font-bold tracking-tight text-white">
          <span className="text-teal-300">Skill</span>Bridge
          <span className="ml-2 hidden text-sm font-medium text-white/80 sm:inline">English Academy</span>
        </Link>

        <div className="ml-auto flex items-center gap-2">
          <LanguageSwitcher locale={locale} />
          <MobileNav items={t.nav} label={locale === "en" ? "Menu" : "Menú"} openLabel={locale === "en" ? "Open menu" : "Abrir menú"} closeLabel={locale === "en" ? "Close menu" : "Cerrar menú"} />
        </div>
      </div>

      {/* Desktop navigation sits on its own row, so longer Spanish labels wrap cleanly instead of squeezing the logo. */}
      <nav aria-label={locale === "en" ? "Main" : "Principal"} className="hidden border-t border-white/10 xl:block">
        <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-8 py-3">
          {t.nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="whitespace-nowrap text-sm font-medium text-white/80 hover:text-white">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
