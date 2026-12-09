import Link from "next/link";
import { copyFor } from "@/lib/locale";

export default function Footer({ locale }) {
  const t = copyFor(locale).footer;

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="font-semibold text-slate-800">{t.line}</p>
        <nav aria-label={locale === "en" ? "Footer" : "Pie de página"}>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {t.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-teal-800 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
