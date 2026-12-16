import Link from "next/link";
import { copyFor } from "@/lib/locale";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import MobileNav from "@/components/layout/MobileNav";

export default function Header({ locale }) {
  const t = copyFor(locale);

  return (
    <header className="sticky top-0 z-50 bg-ink text-white">
      {/* The desktop row widens only at 2xl (1536px), where all links fit on one line. Below that, the menu button is used. */}
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8 2xl:max-w-[1536px]">
        <Link href="/" className="flex shrink-0 flex-col rounded leading-tight tracking-tight text-white">
          <span className="font-bold">
            <span className="text-teal-300">Skill</span>Bridge
          </span>
          <span className="text-xs font-medium text-white/80">English Academy</span>
        </Link>

        <nav aria-label={locale === "en" ? "Main" : "Principal"} className="ml-auto hidden 2xl:flex">
          <ul className="flex items-center gap-x-5">
            {t.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="whitespace-nowrap text-sm font-medium text-white/80 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 2xl:ml-4">
          <LanguageSwitcher locale={locale} />
          <MobileNav items={t.nav} label={locale === "en" ? "Menu" : "Menú"} openLabel={locale === "en" ? "Open menu" : "Abrir menú"} closeLabel={locale === "en" ? "Close menu" : "Cerrar menú"} />
        </div>
      </div>
    </header>
  );
}
